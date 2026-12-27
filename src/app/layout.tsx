// src/app/layout.tsx
import './globals.css';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

const title = 'CodeLapse | Snapshots for VS Code and the command line';
const description =
  'Save local snapshots of your project, compare your work, and go back when you need to. For VS Code and the terminal, next to Git.';

export const metadata = {
  title: {
    default: title,
    template: '%s | CodeLapse Documentation'
  },
  description,
  keywords: ['VS Code', 'extension', 'CLI', 'snapshot', 'git', 'restore', 'AI agents'],
  authors: [{ name: 'YukioTheSage' }],
  openGraph: {
    title,
    description,
    siteName: 'CodeLapse',
    locale: 'en_US',
    type: 'website',
  },
};

// Runs before the first paint. A choice made with the button wins over the system setting.
const themeScript = `try {
  var saved = localStorage.getItem('darkMode');
  if (saved ? saved === 'true' : matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.className} bg-white dark:bg-gray-900 antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}