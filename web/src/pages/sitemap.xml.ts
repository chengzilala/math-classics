import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { lines, site } from '../site';
import { curriculum, allTopics } from '../data/curriculum';

const isHidden = (line: (typeof lines)[number]) => 'hidden' in line && line.hidden;

export const GET: APIRoute = async () => {
  if (new URL(site.url).hostname === 'example.com') {
    console.warn('[SEO] src/site.ts 里的 site.url 还是占位域名 example.com，上线前请改成真实域名。');
  }

  const propositions = await getCollection('propositions');
  const writtenTopics = await getCollection('topics');
  const writtenIds = new Set(writtenTopics.map((entry) => entry.data.id));
  const hiddenLineNames = new Set(lines.filter(isHidden).map((line) => line.name));

  const paths = [
    '/',
    '/about/',
    ...lines.filter((line) => !isHidden(line)).map((line) => `/${line.slug}/`),
    ...curriculum.map((section) => `/topics/${section.slug}/`),
    ...allTopics.filter((topic) => writtenIds.has(topic.slug)).map((topic) => topic.href),
    ...propositions
      .filter((entry) => !hiddenLineNames.has(entry.data.line))
      .map((entry) => `/propositions/${entry.data.id}/`),
  ];

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
