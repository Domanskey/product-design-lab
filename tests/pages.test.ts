import { describe, expect, it } from 'vitest';
import { chapters, emptyCase, toMarkdown } from '../src/lib/portfolio';
import { search } from '../src/lib/search';
import { block, inline } from '../src/lib/rich';

describe('portfolio', () => {
  const a = { title: 'Plan', type: 'plan', fields: [{ label: 'Who', value: 'People' }], updatedAt: '' };
  const mods = [{ n: 1, title: 'Think', lessons: ['1.1', '1.2'] }, { n: 2, title: 'Empty', lessons: ['2.1'] }];
  it('keeps course order, skips empty modules and hidden pieces', () => {
    const s = { artifacts: { '1.2': a, '1.1': a } };
    expect(chapters(s, mods).map((c) => c.pieces.map((p) => p.id))).toEqual([['1.1', '1.2']]);
    expect(chapters(s, mods, ['1.1', '1.2'])).toEqual([]);
    const md = toMarkdown({ ...emptyCase(), title: 'T', result: 'L' }, 'Paid', chapters(s, mods));
    expect(md).toContain('# T\n'); expect(md).toContain('### Plan\n\n**Who**\n\nPeople'); expect(md.endsWith('L\n')).toBe(true);
  });
});
describe('search', () => {
  const e = (id: string, title: string, text: string) => ({ id, title, text, module: '', href: '', summary: '', topics: '' });
  it('ranks titles first and needs every word', () => {
    const list = [e('1', 'Layout', 'color color color'), e('2', 'Color', 'contrast')];
    expect(search(list, 'color').map((r) => r.entry.id)).toEqual(['2', '1']);
    expect(search(list, 'color contrast').map((r) => r.entry.id)).toEqual(['2']);
    expect(search(list, ' ')).toEqual([]);
  });
});
describe('text formatter', () => {
  it('escapes HTML and formats', () => { expect(inline('<b> **x** *y* [a](https://b.c)')).toBe('&lt;b&gt; <strong>x</strong> <em>y</em> <a href="https://b.c">a</a>'); expect(block('- a\n- b')).toBe('<ul><li>a</li><li>b</li></ul>'); });
});
