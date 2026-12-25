import type { Pack } from './types';
import { companies } from './companies';
import { briefs } from './types';

const pack: Pack = {
  id: 'clinic', name: briefs.clinic.name, tagline: briefs.clinic.line, oneLiner: '',
  company: companies.clinic, interviews: [], expert: { themes: [], misleading: { interview: '', why: '' } },
  survey: { intro: '', questions: [], responses: [] }, tickets: [], analytics: { columns: [], weeks: [], notes: [] },
  abTest: { name: '', hypothesis: '', rows: [], metric: '', guardrail: '', notes: '' }, screen: { title: '', about: '', html: '' },
};
export default pack;
