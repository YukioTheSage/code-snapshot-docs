// src/components/docs/DocSearch.tsx
'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon as SearchIcon, XMarkIcon as XIcon } from '@heroicons/react/24/outline';

import type { SearchEntry } from '@/lib/mdx';

const MAX_RESULTS = 8;

/** Sections with all words of the query. Those with a word in the title come first. */
function search(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return entries
    .map((entry) => {
      const title = `${entry.page} ${entry.title}`.toLowerCase();
      const text = entry.text.toLowerCase();
      if (!words.every((word) => title.includes(word) || text.includes(word))) return null;

      const position = Math.max(0, text.indexOf(words[0]) - 40);
      const excerpt = `${position > 0 ? '...' : ''}${entry.text.slice(position, position + 140)}...`;
      return { ...entry, excerpt, score: words.filter((word) => title.includes(word)).length };
    })
    .filter((result): result is NonNullable<typeof result> => result !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS);
}

export default function DocSearch({ entries }: { entries: SearchEntry[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const results = useMemo(() => search(entries, query), [entries, query]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open search modal with keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // CMD+K or CTRL+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      
      // ESC to close
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleResultClick = (href: string) => {
    router.push(href);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-500 shadow-xs hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
      >
        <SearchIcon className="mr-2 h-4 w-4" />
        <span>Search docs...</span>
        <span className="ml-2 hidden items-center text-xs text-gray-400 md:flex">
          <kbd className="rounded-sm border border-gray-300 px-1 py-0.5 dark:border-gray-600">⌘</kbd>
          <span className="mx-0.5">+</span>
          <kbd className="rounded-sm border border-gray-300 px-1 py-0.5 dark:border-gray-600">K</kbd>
        </span>
      </button>
      
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20">
          <div
            className="fixed inset-0 bg-gray-500/25 backdrop-blur-xs transition-opacity"
            onClick={() => setIsOpen(false)}
          ></div>
          
          <div className="mx-auto max-w-2xl transform overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5 transition-all dark:bg-gray-900 dark:ring-gray-700">
            <div className="relative">
              <div className="flex items-center border-b border-gray-200 dark:border-gray-700">
                <SearchIcon className="mx-3 h-5 w-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  className="h-12 w-full border-0 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden focus:ring-0 dark:text-gray-200"
                  placeholder="Search documentation..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close search"
                  className="mr-3 rounded-md p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <XIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              
              {query.trim() !== '' && (
                <div className="max-h-80 overflow-y-auto p-2">
                  {results.length > 0 ? (
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                      {results.map((result, index) => (
                        <li key={index}>
                          <button
                            className="w-full rounded-md px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800"
                            onClick={() => handleResultClick(result.href)}
                          >
                            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                              {result.title === result.page ? result.title : `${result.page}: ${result.title}`}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {result.excerpt}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-sm text-gray-500">
                      No results found for &quot;{query}&quot;
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}