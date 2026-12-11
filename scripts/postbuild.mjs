import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const today = new Date().toISOString().slice(0, 10);

const readItems = (file) => {
  const content = fs.readFileSync(path.join(root, 'src', 'data', file), 'utf8');
  const parsed = JSON.parse(content);
  return Array.isArray(parsed.items) ? parsed.items : [];
};

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const url = (loc, { lastmod = today, changefreq = 'monthly', priority = '0.7' }) =>
  [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');

const insights = readItems('insights.json');
const lab = readItems('lab.json');

const urls = [
  url('https://moussab.com/', { changefreq: 'weekly', priority: '1.0' }),
  url('https://moussab.com/#/now', { priority: '0.8' }),
  url('https://moussab.com/#/insights', { changefreq: 'weekly', priority: '0.9' }),
  ...insights.map((post) =>
    url(`https://moussab.com/#/insights/${post.slug}`, {
      lastmod: post.date || today,
      priority: '0.7',
    })
  ),
  url('https://moussab.com/#/lab', { changefreq: 'weekly', priority: '0.9' }),
  ...lab.map((item) =>
    url(`https://moussab.com/#/lab/${item.slug}`, {
      lastmod: item.date || today,
      priority: '0.7',
    })
  ),
  url('https://moussab.com/card.html', { priority: '0.7' }),
];

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
fs.writeFileSync(path.join(dist, '.nojekyll'), '', 'utf8');

console.log(
  `Postbuild: wrote sitemap.xml (${urls.length} URLs), 404.html, and .nojekyll`
);
