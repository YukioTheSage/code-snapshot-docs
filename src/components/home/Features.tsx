// src/components/home/Features.tsx
import Link from 'next/link';

type FeatureProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  link?: string;
};

function Feature({ title, description, icon, link }: FeatureProps) {
  const content = (
    <div className="group h-full rounded-lg border border-gray-200 bg-white p-6 shadow-xs transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
      <p className="mb-4 text-gray-600 dark:text-gray-400">{description}</p>
      {link && (
        <span
          className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Learn more
          <svg
            className="ml-1 h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      )}
    </div>
  );

  if (link) {
    return <Link href={link} className="block h-full">{content}</Link>;
  }

  return content;
}

export default function Features() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl text-center md:mx-auto">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            A way back at every step
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            CodeLapse fits between saving a file and making a commit. Try things without filling your Git history.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Feature
            title="One-Key Snapshots"
            description="Press Ctrl+Alt+S, or Cmd+Alt+S on a Mac, and type a few words. No staging and no branches."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            link="/docs/user-guide#taking-snapshots"
          />

          <Feature
            title="Restore with a Backup"
            description="Restore a project or a single file. A full restore in VS Code shows what will change and saves a backup first."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            link="/docs/user-guide#restoring-safely"
          />

          <Feature
            title="Next to Git"
            description="Keep small steps for yourself and commit what you want to share. You can also turn a snapshot into a commit."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            }
            link="/docs/git-companion"
          />

          <Feature
            title="Easy to Find"
            description="Add tags, notes, task references and favorites, and filter by date, tag or file."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            }
            link="/docs/user-guide#filtering"
          />

          <Feature
            title="Works in the Terminal"
            description="Use the same snapshots in scripts and CI with the codelapse command. VS Code is not needed, and answers can be JSON."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            }
            link="/docs/cli"
          />

          <Feature
            title="A Safety Net for AI Agents"
            description="Let your coding agent take a snapshot before it starts, so you can see what it did and go back."
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            }
            link="/docs/ai-agents"
          />
        </div>
      </div>
    </section>
  );
}