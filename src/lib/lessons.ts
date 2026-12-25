import { getCollection } from 'astro:content';
import { isReleased, lessonById } from '../data/curriculum';
import { lessonPath } from './base';

export interface LessonMeta { id: string; title: string; summary: string; module: number; minutes: number; href: string; project: string; cards: number }
export async function getLessons() {
  const all = (await getCollection('lessons')).filter((l) => isReleased(l.data.module));
  return all.sort((a, b) => a.data.module - b.data.module || a.data.order - b.data.order);
}
export const slugOf = (id: string) => lessonById(id)!.slug;
export async function getMeta(): Promise<LessonMeta[]> {
  return (await getLessons()).map(({ data: d }) => ({ id: d.id, title: d.title, summary: d.summary, module: d.module, minutes: d.minutes, href: lessonPath(slugOf(d.id)), project: d.projectStep.artifact.title, cards: d.reviewCards.length }));
}
