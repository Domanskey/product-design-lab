import type { Pack } from './types';
import { companies } from './companies';
import { briefs } from './types';

const pack: Pack = {
  id: 'leftovers', name: briefs.leftovers.name, tagline: briefs.leftovers.line, oneLiner: '',
  company: companies.leftovers, interviews: [], expert: { themes: [], misleading: { interview: '', why: '' } },
  survey: { intro: '', questions: [], responses: [] }, tickets: [], analytics: { columns: [], weeks: [], notes: [] },
  abTest: { name: '', hypothesis: '', rows: [], metric: '', guardrail: '', notes: '' }, screen: { title: '', about: '', html: '' },
};
export default pack;
