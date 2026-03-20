import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/ui/Navbar/Navbar';
import { Footer } from '@/components/ui/Footer/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Huisuitbreiden - Zorgeloos uw droomhuis vergroten',
  description: 'Specialist in dakopbouwen en aanbouwen in de Randstad. Van vergunning tot sleutelklare oplevering.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
