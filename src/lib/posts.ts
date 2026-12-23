import type { ComponentType } from 'react';

type PostMeta = { title: string; date: string; summary: string };
type PostModule = { default: ComponentType; meta: PostMeta };

const modules = import.meta.glob<PostModule>('../posts/*.mdx', { eager: true });

export const posts = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: path.split('/').pop()!.replace('.mdx', ''),
    ...mod.meta,
    Component: mod.default,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
