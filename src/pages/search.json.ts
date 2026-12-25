import type { APIRoute } from 'astro';
import { getLessons, slugOf } from '../lib/lessons';
import { lessonPath } from '../lib/base';
import { modules, topicName } from '../data/curriculum';

/** Search index: one entry per lesson, loaded only on the search page. */
export const GET: APIRoute = async () => {
  const clean = (s: string) => s.replace(/<(Fig|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/[#*|{}[\]"`]/g, ' ').replace(/\s+/g, ' ').trim();
  const index = (await getLessons()).map(({ data: d, body = '' }) => ({ id: d.id, title: d.title, module: modules[d.module - 1].title, href: lessonPath(slugOf(d.id)), summary: d.summary, topics: d.topics.map(topicName).join(', '), text: clean(`${body} ${d.situation} ${d.case.company}. ${d.case.story}`) }));
  return new Response(JSON.stringify(index), { headers: { 'content-type': 'application/json' } });
};
