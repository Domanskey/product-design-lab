const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Every internal link and asset goes through here. Pages always end in a slash. */
export function withBase(path = '/'): string {
  const [, pathname, suffix = ''] = path.match(/^([^?#]*)(.*)$/)!;
  let clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!clean.endsWith('/') && !/\.[a-z0-9]+$/i.test(clean)) clean += '/';
  return `${BASE}${clean}${suffix}`;
}
export const lessonPath = (slug: string) => withBase(`/lessons/${slug}/`);
