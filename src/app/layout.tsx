import type { Metadata } from 'next';
import { Inter, Playfair_Display, Geist } from 'next/font/google';
import './globals.css';
import { cn } from "@/lib/utils";
import { SkipToContent } from '@/components/layout';
import { AppProviders } from '@/providers';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Sahitya Akademi',
  description: 'Official Digital Experience Platform of Sahitya Akademi',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(playfair.variable, "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body>
  <SkipToContent />

  <AppProviders>
    {children}
  </AppProviders>
</body>
    </html>
  );
}