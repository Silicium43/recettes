import './globals.css';
import { Navbar } from '@/components/Navbar';
import { ReactNode } from 'react';
import { Fraunces, Outfit } from 'next/font/google';

// Serif distinctive pour les en-têtes (Nonna's Italian aesthetic)
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
});

// Sans-serif élégante et chaleureuse pour le texte (Outfit remplace Inter/System)
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '700'],
});

export const metadata = {
  title: 'La Cuisine de Nonna',
  description: 'Gérez vos recettes familiales et votre liste de courses.',
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${outfit.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛒</text></svg>" />
      </head>
      <body style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
          <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-6 md:px-6 safe-p-bottom">
            {children}
          </main>
          {/* Menu flottant bas remplaçant la navbar haute générique */}
          <Navbar />
        </div>
      </body>
    </html>
  );
}
