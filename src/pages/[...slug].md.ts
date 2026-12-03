// Every docs page as plain Markdown at its own URL plus ".md" (/work/quickstart.md), for pasting into an assistant or
// fetching from an agent. The MDX import block at the top is dropped (imports inside code samples stay); component
// tags stay, since they still read as structure.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('docs')).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));

export const GET: APIRoute<{ entry: CollectionEntry<'docs'> }> = ({ props: { entry }, site }) => {
  const url = new URL(entry.id === 'index' ? '/' : `/${entry.id}/`, site ?? 'https://docs.surogate.ai');
  const body = (entry.body ?? '').replace(/^(?:\s*import\s[^\n]*\n)+/, '').trim();
  const head = [`# ${entry.data.title}`, entry.data.description && `> ${entry.data.description}`, `Source: ${url.href}`];
  return new Response(`${head.filter(Boolean).join('\n\n')}\n\n${body}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
