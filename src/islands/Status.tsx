import { useStore } from '../lib/store';
export default function Status({ lesson, minutes }: { lesson: string; minutes: number }) {
  const done = useStore((s) => !!s.completed[lesson]);
  const steps = useStore((s) => s.steps[lesson]?.length ?? 0);
  return <span className={`status ${done ? 'done' : ''}`}>{done ? 'Done' : steps ? `${steps} of 6 steps` : `${minutes} min`}</span>;
}
