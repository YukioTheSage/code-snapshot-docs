// src/app/docs/page.tsx
import Link from 'next/link';
import DocSearch from './DocSearch';
import { docPages } from '@/lib/docs-nav';
import { getSearchIndex } from '@/lib/mdx';

export const metadata = {
  title: 'Documentation',
  description: 'How to use CodeLapse, the snapshot tool for VS Code and the command line',
};

export default function DocsPage() {
  return (
    <div>
      <div className="not-prose mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">CodeLapse Documentation</h1>
        <div>
          <DocSearch entries={getSearchIndex()} />
        </div>
      </div>

      <p className="text-xl text-gray-700 dark:text-gray-300">
        CodeLapse saves local snapshots of your project, so you can compare your work, get a file back, or return to an
        earlier state. Use it in VS Code, in a terminal, or both.
      </p>

      <p>
        These docs describe the released versions: extension 0.9.6 and command line 2.0.0. See{' '}
        <Link href="/docs/roadmap">Releases and Roadmap</Link> for what comes next.
      </p>

      <h2 className="text-2xl font-semibold mt-8">Documentation Sections</h2>

      <div className="not-prose grid gap-6 md:grid-cols-2">
        {docPages
          .filter((page) => page.slug)
          .map((page) => (
            <DocCard key={page.href} {...page} />
          ))}
      </div>
    </div>
  );
}

function DocCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description?: string;
  href: string;
  icon?: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-lg border border-gray-200 bg-white p-6 shadow-xs transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-2xl dark:bg-indigo-900">
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-gray-600 dark:text-gray-300">{description}</p>
        </div>
      </div>
    </Link>
  );
}
