import { defineConfig } from 'vite';
import { metadata, metaTags, origin, sitePages } from './src/data/seo.js';
import { brandImageSources, campaignWidths, homeCampaignSizes, mobileCampaignMedia, mobileCampaignWidths } from './src/data/brandImages.js';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function routeMetadata() {
  return {
    name: 'velora-route-metadata',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const entry = bundle['index.html'];
      const template = entry.source;
      for (const { path, aliases = [] } of sitePages) {
        const meta = metadata(path);
        const tags = [
          '<title>' + escape(meta.title) + '</title>',
          ...(path === '/' ? [
            '<link rel="preload" as="image" fetchpriority="high" media="' + mobileCampaignMedia + '" imagesrcset="' + brandImageSources('hero', mobileCampaignWidths) + '" imagesizes="' + homeCampaignSizes + '">',
            '<link rel="preload" as="image" fetchpriority="high" media="not all and ' + mobileCampaignMedia + '" imagesrcset="' + brandImageSources('hero', campaignWidths) + '" imagesizes="' + homeCampaignSizes + '">',
          ] : []),
          ...metaTags(meta).filter(([, , value]) => value).map(([attr, name, value]) => '<meta ' + attr + '="' + name + '" content="' + escape(value) + '">'),
          '<link rel="canonical" href="' + meta.canonical + '">',
          '<script type="application/ld+json" id="route-schema">' + JSON.stringify(meta.structured).replaceAll('<', '\\u003c') + '</script>',
        ].join('\n');
        const html = template.replace('<!-- route-meta -->', tags);
        if (path === '/') entry.source = html;
        else this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source: html });
        for (const alias of aliases) this.emitFile({ type: 'asset', fileName: alias.slice(1) + '/index.html', source: html });
      }
      const urls = sitePages.map(({ path }) => '<url><loc>' + origin + path + '</loc></url>').join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n' });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' });
    },
  };
}

export default defineConfig({
  plugins: [routeMetadata()],
  esbuild: { jsx: 'automatic' },
});
