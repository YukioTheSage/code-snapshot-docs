// src/app/docs/DocPage.tsx
import type { Metadata } from 'next';
import { getDoc } from '@/lib/mdx';
import PrevNextButtons from './PrevNextButtons';

export async function docMetadata(slug: string): Promise<Metadata> {
  const { frontmatter } = await getDoc(slug);
  return { title: frontmatter.title, description: frontmatter.description };
}

export default async function DocPage({ slug }: { slug: string }) {
  const { content } = await getDoc(slug);

  return (
    <article className="flex flex-col gap-6">
      <div className="prose prose-indigo dark:prose-invert max-w-none">{content}</div>
      <PrevNextButtons />
    </article>
  );
}
