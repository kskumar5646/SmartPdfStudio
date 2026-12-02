import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { generateSitemapXml } from './src/utilities/sitemapGenerator';
import { TOOLS } from './src/tools/toolRegistry';
import { SITE_PAGES, SITE_PAGE_ORDER } from './src/data/sitePages';

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildPrerenderedHtml(
  templateHtml: string,
  opts: {
    routePath: string;
    baseUrl: string;
    title: string;
    description: string;
    heading: string;
    bodySummary: string;
    robots?: string;
    jsonLd?: Record<string, unknown>;
  }
): string {
  const cleanBase = opts.baseUrl.replace(/\/+$/, '');
  const cleanRoute = opts.routePath.startsWith('/') ? opts.routePath : `/${opts.routePath}`;
  const canonicalUrl = cleanBase ? `${cleanBase}${cleanRoute}` : cleanRoute;
  const safeTitle = escapeHtmlAttr(opts.title);
  const safeDesc = escapeHtmlAttr(opts.description);
  const safeCanon = escapeHtmlAttr(canonicalUrl);
  const robotsValue = opts.robots || 'index, follow';
  const safeRobots = escapeHtmlAttr(robotsValue);
  const isNoIndex = robotsValue.toLowerCase().includes('noindex');

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${safeRobots}" />\n    <meta name="googlebot" content="${safeRobots}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      isNoIndex
        ? ''
        : `<link rel="canonical" href="${safeCanon}" />\n    <meta property="og:url" content="${safeCanon}" />\n    <script type="application/ld+json">${safeJsonLd(opts.jsonLd || {})}</script>`
    )
    .replace(
      /<div id="root"><\/div>/i,
      `<div id="root"></div>\n    <noscript><main style="max-width:760px;margin:2rem auto;padding:1rem;font-family:sans-serif"><h1>${escapeHtmlAttr(opts.heading)}</h1><p>${escapeHtmlAttr(opts.bodySummary)}</p><p><a href="/">Back to Smart PDF Studio</a></p></main></noscript>`
    );

  return html;
}

function resolveRequestOrigin(headers: Record<string, string | string[] | undefined>): string {
  const rawProto = headers['x-forwarded-proto'];
  const rawHost = headers['x-forwarded-host'] || headers.host;
  const proto = Array.isArray(rawProto) ? rawProto[0] : rawProto;
  const host = Array.isArray(rawHost) ? rawHost[0] : rawHost;
  if (host) {
    const scheme = proto
      ? proto.split(',')[0].trim()
      : host.startsWith('localhost') || host.startsWith('127.0.0.1')
      ? 'http'
      : 'https';
    return `${scheme}://${host.split(',')[0].trim()}`;
  }
  return process.env.APP_URL || process.env.VITE_SITE_URL || 'http://localhost:3000';
}

function dynamicSitemapPlugin(): Plugin {
  const serveSitemap = (
    req: { url?: string; method?: string; headers: Record<string, string | string[] | undefined> },
    res: { statusCode: number; setHeader: (name: string, value: string) => void; end: (chunk?: string) => void },
    next: () => void
  ) => {
    const requestPath = (req.url || '').split('?')[0];
    if (
      (req.method === 'GET' || req.method === 'HEAD') &&
      (requestPath === '/sitemap.xml' ||
        requestPath === '/api/sitemap' ||
        requestPath === '/api/sitemap.xml')
    ) {
      const origin = resolveRequestOrigin(req.headers);
      const xml = generateSitemapXml(origin);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.end(req.method === 'HEAD' ? '' : xml);
      return;
    }
    next();
  };

  return {
    name: 'dynamic-sitemap-xml',
    enforce: 'post',
    configureServer(server) {
      server.middlewares.use(serveSitemap);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveSitemap);
    },
    generateBundle(_options, bundle) {
      const envSiteUrl = process.env.VITE_SITE_URL?.trim() || '';
      const envAppUrl = process.env.APP_URL?.trim() || '';
      const isInternalDevUrl =
        /ais-dev-|localhost|127\.0\.0\.1/i.test(envAppUrl);
      const configuredBase = envSiteUrl || (!isInternalDevUrl ? envAppUrl : '');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: generateSitemapXml(configuredBase),
      });

      const indexChunk = bundle['index.html'];
      const templateHtml =
        indexChunk && indexChunk.type === 'asset' && typeof indexChunk.source === 'string'
          ? indexChunk.source
          : null;

      if (!templateHtml) return;

      // Pre-render static SEO landing HTML for every tool route (/tool/<id>)
      for (const tool of TOOLS) {
        const routePath = `/tool/${tool.id}`;
        const pageTitle = `${tool.name} – Free Online Tool | Smart PDF Studio`;
        const pageDesc = `${tool.description} Runs 100% inside your browser with zero uploads.`;
        const html = buildPrerenderedHtml(templateHtml, {
          routePath,
          baseUrl: configuredBase,
          title: pageTitle,
          description: pageDesc,
          heading: tool.name,
          bodySummary: pageDesc,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: `${tool.name} – Smart PDF Studio`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            description: pageDesc,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        });
        this.emitFile({
          type: 'asset',
          fileName: `tool/${tool.id}/index.html`,
          source: html,
        });
      }

      // Pre-render static SEO HTML for Trust, Legal & HTML Sitemap routes
      for (const pageId of SITE_PAGE_ORDER) {
        const doc = SITE_PAGES[pageId];
        if (!doc) continue;
        const routeSlug = doc.slug.replace(/^\/+/, '');
        const html = buildPrerenderedHtml(templateHtml, {
          routePath: doc.slug,
          baseUrl: configuredBase,
          title: doc.metaTitle,
          description: doc.metaDescription,
          heading: doc.title,
          bodySummary: doc.subtitle || doc.metaDescription,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: doc.metaTitle,
            description: doc.metaDescription,
          },
        });
        this.emitFile({
          type: 'asset',
          fileName: `${routeSlug}/index.html`,
          source: html,
        });
      }

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap/index.html',
        source: buildPrerenderedHtml(templateHtml, {
          routePath: '/sitemap',
          baseUrl: configuredBase,
          title: 'Sitemap – All PDF & Image Tools | Smart PDF Studio',
          description:
            'Complete HTML & XML directory covering all 80 browser PDF/image tools, Trust pages, and Legal policies for Smart PDF Studio.',
          heading: 'Smart PDF Studio Sitemap',
          bodySummary: 'Browse all 80 client-side PDF and image tools, About, Contact, and Legal pages.',
          robots: 'index, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Smart PDF Studio Sitemap',
          },
        }),
      });

      // Pre-render explicit noindex 404.html so non-existent routes are never indexed
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: buildPrerenderedHtml(templateHtml, {
          routePath: '/404',
          baseUrl: configuredBase,
          title: 'Page Not Found | Smart PDF Studio',
          description: 'The requested page or temporary file could not be found on Smart PDF Studio.',
          heading: 'Page Not Found',
          bodySummary: 'This page or temporary resource does not exist. Return to Smart PDF Studio to access our PDF and image tools.',
          robots: 'noindex, nofollow, noarchive',
        }),
      });
    },
  };
}

function pdfjsAssetsPlugin(): Plugin {
  const cmapsDir = path.resolve(__dirname, 'node_modules/pdfjs-dist/cmaps');
  const standardFontsDir = path.resolve(__dirname, 'node_modules/pdfjs-dist/standard_fonts');

  const servePdfJsAsset = (
    req: { url?: string; method?: string },
    res: { statusCode: number; setHeader: (name: string, value: string) => void; end: (chunk?: Uint8Array | string) => void },
    next: () => void
  ) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const requestPath = (req.url || '').split('?')[0];
    if (requestPath.startsWith('/__sps_download__/') || requestPath === '/__sps_sw_ping__') {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(req.method === 'HEAD' ? '' : 'Virtual download stream not active.');
      return;
    }
    let baseDir: string | null = null;
    let relName = '';
    if (requestPath.startsWith('/pdfjs/cmaps/')) {
      baseDir = cmapsDir;
      relName = requestPath.slice('/pdfjs/cmaps/'.length);
    } else if (requestPath.startsWith('/pdfjs/standard_fonts/')) {
      baseDir = standardFontsDir;
      relName = requestPath.slice('/pdfjs/standard_fonts/'.length);
    }
    if (!baseDir || !relName || relName.includes('..') || relName.includes('/') || relName.includes('\\')) {
      next();
      return;
    }
    const fullPath = path.join(baseDir, relName);
    if (!fs.existsSync(fullPath)) {
      next();
      return;
    }
    const data = fs.readFileSync(fullPath);
    res.statusCode = 200;
    const ext = path.extname(relName).toLowerCase();
    const contentType =
      ext === '.ttf'
        ? 'font/ttf'
        : ext === '.pfb'
          ? 'application/octet-stream'
          : ext === '.bcmap'
            ? 'application/octet-stream'
            : 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end(req.method === 'HEAD' ? '' : data);
  };

  return {
    name: 'pdfjs-cmaps-and-standard-fonts',
    configureServer(server) {
      server.middlewares.use(servePdfJsAsset);
    },
    configurePreviewServer(server) {
      server.middlewares.use(servePdfJsAsset);
    },
    generateBundle() {
      const emitDir = (srcDir: string, outPrefix: string) => {
        if (!fs.existsSync(srcDir)) return;
        for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
          if (!entry.isFile()) continue;
          const source = fs.readFileSync(path.join(srcDir, entry.name));
          this.emitFile({
            type: 'asset',
            fileName: `${outPrefix}/${entry.name}`,
            source,
          });
        }
      };
      emitDir(cmapsDir, 'pdfjs/cmaps');
      emitDir(standardFontsDir, 'pdfjs/standard_fonts');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), dynamicSitemapPlugin(), pdfjsAssetsPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (id.includes('pdfjs-dist')) return 'vendor-pdfjs';
            if (id.includes('tesseract.js')) return 'vendor-ocr';
            if (id.includes('pptxgenjs')) return 'vendor-pptx';
            if (id.includes('xlsx')) return 'vendor-xlsx';
            if (id.includes('html2canvas')) return 'vendor-html2canvas';
            if (id.includes('pdf-lib')) return 'vendor-pdf-lib';
            if (id.includes('jspdf')) return 'vendor-jspdf';
            if (id.includes('jszip')) return 'vendor-zip';
            if (id.includes('qrcode') || id.includes('jsbarcode')) return 'vendor-codes';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react')) return 'vendor-react';
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      ws: process.env.DISABLE_HMR === 'true' ? false : undefined,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
