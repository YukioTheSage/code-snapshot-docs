// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['next-mdx-remote'],
  // Optional: Configure rewrites for cleaner URLs
  async rewrites() {
    return [
      // Example: /getting-started instead of /docs/getting-started
      {
        source: '/getting-started',
        destination: '/docs/getting-started',
      },
      {
        source: '/user-guide',
        destination: '/docs/user-guide',
      },
      {
        source: '/git-companion',
        destination: '/docs/git-companion',
      },
      {
        source: '/developer-guide',
        destination: '/docs/developer-guide',
      },
      {
        source: '/roadmap',
        destination: '/docs/roadmap',
      },
      {
        source: '/cli',
        destination: '/docs/cli',
      },
      {
        source: '/ai-agents',
        destination: '/docs/ai-agents',
      },
      {
        source: '/semantic-search',
        destination: '/docs/semantic-search',
      },
      {
        source: '/settings',
        destination: '/docs/settings',
      },
      {
        source: '/troubleshooting',
        destination: '/docs/troubleshooting',
      },
      {
        source: '/faqs',
        destination: '/docs/faqs',
      },
    ];
  },
};

module.exports = nextConfig;