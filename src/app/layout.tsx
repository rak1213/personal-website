import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: {
    icon: '/icon.svg',
  },
  title: 'Rakshit Gupta | AI/ML Engineer',
  description:
    'AI/ML Engineer & Founding Engineer at GetGia.ai. Building production-grade LLM pipelines, RAG systems, and scalable backend infrastructure. MSc in Computing & Data Analytics.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'LLM',
    'RAG',
    'Python',
    'TypeScript',
    'Full Stack',
    'Machine Learning',
    'Deep Learning',
    'NLP',
  ],
  authors: [{ name: 'Rakshit Gupta' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Rakshit Gupta | AI/ML Engineer',
    description:
      'AI/ML Engineer & Founding Engineer at GetGia.ai. Building production-grade LLM pipelines and scalable backend infrastructure.',
    siteName: 'Rakshit Gupta Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rakshit Gupta | AI/ML Engineer',
    description:
      'AI/ML Engineer & Founding Engineer at GetGia.ai. Building production-grade LLM pipelines and scalable backend infrastructure.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-background text-text-primary antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
