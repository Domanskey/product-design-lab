import type { Artifact, State } from './store';

export interface CaseInfo { title: string; role: string; summary: string; result: string; hidden: string[] }
export const emptyCase = (): CaseInfo => ({ title: '', role: '', summary: '', result: '', hidden: [] });
export interface Chapter { n: number; title: string; pieces: { id: string; artifact: Artifact }[] }

export function chapters(s: Pick<State, 'artifacts'>, modules: { n: number; title: string; lessons: string[] }[], hidden: string[] = []): Chapter[] {
  return modules.map((m) => ({ n: m.n, title: m.title, pieces: m.lessons.filter((id) => s.artifacts[id] && !hidden.includes(id)).map((id) => ({ id, artifact: s.artifacts[id] })) })).filter((c) => c.pieces.length);
}
export function toMarkdown(info: CaseInfo, product: string, list: Chapter[]): string {
  const out = [`# ${info.title || product}`, '', `*Practice project based on a fictional brief: ${product}*`, ''];
  if (info.role) out.push(`**My role:** ${info.role}`, '');
  if (info.summary) out.push('## Summary', '', info.summary, '');
  for (const c of list) {
    out.push(`## ${c.title}`, '');
    for (const { artifact: a } of c.pieces) { out.push(`### ${a.title}`, ''); for (const f of a.fields) out.push(`**${f.label}**`, '', f.value.trim(), ''); }
  }
  if (info.result) out.push('## What I learned', '', info.result, '');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
