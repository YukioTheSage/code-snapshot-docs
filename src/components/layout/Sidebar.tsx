// src/components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { docGroups } from '@/lib/docs-nav';

// The group that holds the current page starts open
function groupsFor(pathname: string): Record<string, boolean> {
  return Object.fromEntries(
    docGroups.map((group) => [
      group.title,
      group.pages.some(
        (link) => pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/docs')
      ),
    ])
  );
}

export default function Sidebar({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState(() => groupsFor(pathname));
  const [shownPath, setShownPath] = useState(pathname);

  // Start again from the current page's group after a page change
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setExpandedGroups(groupsFor(pathname));
  }

  const toggleGroup = (groupTitle: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupTitle]: !prev[groupTitle],
    }));
  };
  
  return (
    <nav className={`py-4 ${className}`}>
      <div className="mb-8">
        <Link 
          href="/docs" 
          className="text-lg font-semibold text-gray-900 dark:text-white"
        >
          Documentation
        </Link>
      </div>
      
      <div className="space-y-6">
        {docGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <button
              className="flex w-full items-center justify-between text-sm font-medium text-gray-900 dark:text-white"
              onClick={() => toggleGroup(group.title)}
            >
              <span>{group.title}</span>
              <ChevronDownIcon 
                className={`h-4 w-4 transition-transform ${
                  expandedGroups[group.title] ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            {expandedGroups[group.title] && (
              <ul className="ml-2 space-y-1 border-l border-gray-200 pl-4 dark:border-gray-700">
                {group.pages.map((link) => {
                  const isActive = pathname === link.href;
                  const isInActivePath = pathname.startsWith(link.href) && link.href !== '/docs';
                  
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`block rounded-md py-1 text-sm ${
                          isActive
                            ? 'font-medium text-indigo-600 dark:text-indigo-400'
                            : isInActivePath
                            ? 'font-medium text-gray-700 dark:text-gray-300'
                            : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                        }`}
                      >
                        {link.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}