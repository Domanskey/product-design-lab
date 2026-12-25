import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { lesson } from './lib/schemas';

const lessons = defineCollection({ loader: glob({ base: './src/content/lessons', pattern: '*.mdx' }), schema: lesson });
export const collections = { lessons };
