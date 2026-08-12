import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'DSA Soft Tech Solutions — Full-Service IT Company',
  description:
    'DSA Soft Tech Solutions delivers world-class web development, mobile apps, cloud infrastructure & creative design — empowering businesses to thrive.',
  keywords: 'Laravel, WordPress, React, Flutter, AWS, Mobile Apps, UI/UX, DevOps',
  openGraph: {
    title: 'DSA Soft Tech Solutions',
    description: 'Full-Service IT Solutions — Web, Mobile, Cloud & Design',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen bg-[#050714] flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
