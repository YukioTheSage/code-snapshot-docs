// src/components/docs/PrevNextButtons.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { docPages } from '@/lib/docs-nav';

export default function PrevNextButtons() {
  const pathname = usePathname();
  
  // Find the current page in the navigation
  const currentIndex = docPages.findIndex((page) => page.href === pathname);
  
  // If current page is not in the navigation, don't render buttons
  if (currentIndex === -1) {
    return null;
  }
  
  const prevPage = currentIndex > 0 ? docPages[currentIndex - 1] : null;
  const nextPage = currentIndex < docPages.length - 1 ? docPages[currentIndex + 1] : null;
  
  return (
    <div className="mt-12 flex items-center justify-between border-t border-gray-200 pt-6 dark:border-gray-700">
      <div>
        {prevPage ? (
          <Link
            href={prevPage.href}
            className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <ChevronLeftIcon className="mr-1 h-5 w-5" aria-hidden="true" />
            <span>{prevPage.title}</span>
          </Link>
        ) : (
          <div />
        )}
      </div>
      
      <div>
        {nextPage ? (
          <Link
            href={nextPage.href}
            className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <span>{nextPage.title}</span>
            <ChevronRightIcon className="ml-1 h-5 w-5" aria-hidden="true" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}