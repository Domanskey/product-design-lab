export interface Entry { id: string; title: string; module: string; href: string; summary: string; topics: string; text: string }
const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
/** Every word must appear somewhere. Titles and topics count more than running text. */
export function search(entries: Entry[], query: string): { entry: Entry; snippet: string }[] {
  const words = norm(query).split(/[^a-z0-9]+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  return entries.map((entry) => {
    const f = { title: norm(entry.title), topics: norm(entry.topics), summary: norm(entry.summary), text: norm(entry.text) };
    let score = 0;
    for (const w of words) {
      const hit = (f.title.includes(w) ? 12 : 0) + (f.topics.includes(w) ? 10 : 0) + (f.summary.includes(w) ? 4 : 0) + Math.min(5, f.text.split(w).length - 1);
      if (!hit) return { entry, snippet: '', score: 0 };
      score += hit;
    }
    const at = f.text.indexOf(words[0]);
    const start = Math.max(0, entry.text.lastIndexOf(' ', Math.max(0, at - 60)));
    return { entry, score, snippet: at < 0 ? entry.summary : `${start ? '… ' : ''}${entry.text.slice(start, at + 110).trim()} …` };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).map(({ entry, snippet }) => ({ entry, snippet }));
}
