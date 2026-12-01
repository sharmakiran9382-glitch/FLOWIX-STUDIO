import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FLOWIX | Digital Studio',
  description: 'Modern web experiences, storefronts, and digital interfaces by Flowix Studio.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090b] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
