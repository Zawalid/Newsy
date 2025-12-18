import type { Metadata } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import '@/styles/globals.css';

import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { LoaderCircle } from 'lucide-react';
import Providers from './providers';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Newsy - Your Newsletters, Simplified',
  description: 'Declutter your inbox and enjoy a distraction-free reading experience with Newsy.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en'>
      <body className={`${inter.variable} ${robotoMono.variable} antialiased font-sans`}>
        <ThemeProvider attribute='class' defaultTheme='light' enableSystem disableTransitionOnChange>
          <Providers>{children}</Providers>
          <Toaster
            position='bottom-right'
            icons={{ loading: <LoaderCircle className='text-muted-foreground animate-spin text-lg' /> }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
