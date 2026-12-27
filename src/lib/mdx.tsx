// src/lib/mdx.tsx
import fs from 'fs';
import path from 'path';
import { compileMDX } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkGfm from 'remark-gfm';
import React, { type ComponentProps } from 'react';
import Link from 'next/link';

import CodeBlock from '@/app/docs/CodeBlock';
import { docPages } from '@/lib/docs-nav';

export type Frontmatter = {
  title: string;
  description: string;
};

export type SearchEntry = {
  title: string;
  page: string;
  href: string;
  text: string;
};

const contentDirectory = path.join(process.cwd(), 'src/content/docs');

const linkClass =
  'text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300';

// Custom components for MDX rendering
const components = {
  // A fenced block arrives as <pre><code className="language-x">
  pre: ({ children }: ComponentProps<'pre'>) => {
    const code = React.isValidElement<ComponentProps<'code'>>(children) ? children.props : undefined;
    const language = /language-(\S+)/.exec(code?.className ?? '')?.[1];
    return <CodeBlock language={language}>{code?.children ?? children}</CodeBlock>;
  },
  a: ({ href = '', children }: ComponentProps<'a'>) =>
    href.startsWith('http') ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {children}
      </a>
    ) : (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    ),
  table: (props: ComponentProps<'table'>) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  // Notes, without the italics and quotation marks of a quote
  blockquote: ({ children }: ComponentProps<'blockquote'>) => (
    <blockquote className="not-italic [&_p]:before:content-none [&_p]:after:content-none">{children}</blockquote>
  ),
  kbd: ({ children }: ComponentProps<'kbd'>) => (
    <kbd className="whitespace-nowrap rounded-sm bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-800">
      {children}
    </kbd>
  ),
};

function readDoc(slug: string): string {
  return fs.readFileSync(path.join(contentDirectory, `${slug}.mdx`), 'utf8');
}

// Errors are not caught here, so that a page that cannot be compiled fails the build
export async function getDoc(slug: string) {
  return compileMDX<Frontmatter>({
    source: readDoc(slug),
    components,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]],
        format: 'mdx',
      },
    },
  });
}

/** Text without Markdown marks, for search results */
function plainText(markdown: string): string {
  return markdown
    .replace(/<[^>`]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/[|>#]/g, ' ')
    .replace(/-{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The same ID that rehype-slug gives a heading */
function headingId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

/** One entry for each section of each page */
export function getSearchIndex(): SearchEntry[] {
  return docPages.flatMap((page) => {
    if (!page.slug) return [];
    const body = readDoc(page.slug).replace(/^---\n[\s\S]*?\n---\n/, '');
    const entries: SearchEntry[] = [];
    let lines: string[] = [];
    let title = page.title;
    let href = page.href;
    let inCode = false;

    const finish = () => {
      const text = plainText(lines.join('\n'));
      if (text) entries.push({ title, page: page.title, href, text });
      lines = [];
    };

    for (const line of body.split('\n')) {
      if (line.startsWith('```')) {
        inCode = !inCode;
        continue;
      }
      const heading = inCode ? null : /^#{2,6}\s+(.+)$/.exec(line);
      if (heading) {
        finish();
        title = plainText(heading[1]);
        href = `${page.href}#${headingId(title)}`;
      } else if (inCode || !line.startsWith('# ')) {
        lines.push(line);
      }
    }
    finish();
    return entries;
  });
}
