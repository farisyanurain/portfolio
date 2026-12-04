import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import '../css/styles.css';

export const metadata: Metadata = {
  title: "Farisya Nur'Ain | Digital Portfolio",
  description: "Portfolio of Farisya Nur'Ain, featuring projects, education, and experience.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-midnight text-white font-sans antialiased selection:bg-sakura selection:text-white overflow-x-hidden flex min-h-screen flex-col relative">
        <Script src="/js/app.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
