import type { BriefId } from '../../lib/store';

export interface Interview { id: string; person: string; about: string; turns: { who: 'Q' | 'A'; text: string }[] }
export interface SurveyQuestion { id: string; text: string; options?: string[]; /** Set on badly worded questions. Shown only on request. */ flaw?: string }
export interface Pack {
  id: BriefId;
  name: string;
  tagline: string;
  oneLiner: string;
  company: { heading: string; body: string }[];
  interviews: Interview[];
  /** What an experienced researcher would mark. Shown after the learner has coded. */
  expert: { themes: { name: string; insight: string; quotes: { interview: string; turn: number }[] }[]; misleading: { interview: string; why: string } };
  survey: { intro: string; questions: SurveyQuestion[]; responses: Record<string, string>[] };
  tickets: { id: string; week: number; channel: string; subject: string; body: string }[];
  analytics: { columns: string[]; weeks: (string | number)[][]; notes: string[] };
  abTest: { name: string; hypothesis: string; rows: { group: string; people: number; converted: number; guardrail: number }[]; metric: string; guardrail: string; notes: string };
  screen: { title: string; about: string; html: string };
}
export const briefs: Record<BriefId, { name: string; line: string; good: string }> = {
  leftovers: { name: 'Leftovers', line: 'A household app to waste less food.', good: 'Good if you like habits, families and everyday routines.' },
  clinic: { name: 'Clinic Queue', line: 'Booking and waiting for appointments at a small clinic.', good: 'Good if you like services, staff tools and people under stress.' },
  paid: { name: 'Paid', line: 'Invoicing and late payments for freelancers.', good: 'Good if you like money, trust and small-business problems.' },
};
export const loadPack = async (id: BriefId): Promise<Pack> => {
  if (id === 'clinic') return (await import('./clinic')).default;
  if (id === 'paid') return (await import('./paid')).default;
  return (await import('./leftovers')).default;
};
