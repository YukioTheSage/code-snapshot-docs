// The docs pages, in reading order. The sidebar, the previous and next links,
// the overview and the search all use this list.
export type DocPageEntry = {
  title: string;
  href: string;
  /** File name in src/content/docs, without .mdx. The overview has none. */
  slug?: string;
  description?: string;
  icon?: string;
};

export type DocGroup = {
  title: string;
  pages: DocPageEntry[];
};

export const docGroups: DocGroup[] = [
  {
    title: 'Introduction',
    pages: [
      { title: 'Overview', href: '/docs' },
      {
        title: 'Getting Started',
        href: '/docs/getting-started',
        slug: 'getting-started',
        description: 'Install CodeLapse and take your first snapshot.',
        icon: '📥',
      },
    ],
  },
  {
    title: 'Using CodeLapse',
    pages: [
      {
        title: 'User Guide',
        href: '/docs/user-guide',
        slug: 'user-guide',
        description: 'Take, browse, compare and restore snapshots in VS Code.',
        icon: '📖',
      },
      {
        title: 'Command Line',
        href: '/docs/cli',
        slug: 'cli',
        description: 'Snapshots in a terminal, in scripts and in CI.',
        icon: '⌨️',
      },
      {
        title: 'AI Agents',
        href: '/docs/ai-agents',
        slug: 'ai-agents',
        description: 'Give an AI coding agent a way back.',
        icon: '🤖',
      },
      {
        title: 'Git Companion',
        href: '/docs/git-companion',
        slug: 'git-companion',
        description: 'How snapshots and commits work together.',
        icon: '🔄',
      },
      {
        title: 'Semantic Search',
        href: '/docs/semantic-search',
        slug: 'semantic-search',
        description: 'Experimental: ask for code in your own words.',
        icon: '🔍',
      },
      {
        title: 'Settings',
        href: '/docs/settings',
        slug: 'settings',
        description: 'Every setting, its default and what it does.',
        icon: '⚙️',
      },
    ],
  },
  {
    title: 'Help',
    pages: [
      {
        title: 'Troubleshooting',
        href: '/docs/troubleshooting',
        slug: 'troubleshooting',
        description: 'Fix common problems.',
        icon: '🔧',
      },
      {
        title: 'FAQs',
        href: '/docs/faqs',
        slug: 'faqs',
        description: 'Short answers to common questions.',
        icon: '💬',
      },
    ],
  },
  {
    title: 'Project',
    pages: [
      {
        title: 'Releases and Roadmap',
        href: '/docs/roadmap',
        slug: 'roadmap',
        description: 'What you can install today, and what comes next.',
        icon: '🛣️',
      },
      {
        title: 'Developer Guide',
        href: '/docs/developer-guide',
        slug: 'developer-guide',
        description: 'Build, test and change CodeLapse.',
        icon: '👩‍💻',
      },
    ],
  },
];

export const docPages: DocPageEntry[] = docGroups.flatMap((group) => group.pages);
