import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utktech.shop'),
  title: 'DeutschFIT | Premium German Language Coaching by Utkal Das',
  description:
    'Personalized German coaching designed to help you speak confidently, prepare for Goethe, ÖSD, and TestDaF exams, and unlock exciting education and career opportunities in Europe.',
  keywords: [
    'German coaching',
    'Learn German online',
    'Goethe Zertifikat preparation',
    'TestDaF prep',
    'ÖSD German',
    'Utkal Das German tutor',
    'DeutschFIT',
    'German speaking practice',
    'utktech.shop',
  ],
  authors: [{ name: 'Utkal Das' }],
  alternates: {
    canonical: 'https://www.utktech.shop',
  },
  openGraph: {
    title: 'DeutschFIT | Learn German, Open Opportunities in Europe',
    description:
      'Personalized German coaching designed to help you speak confidently, prepare for exams, and unlock education and career opportunities in Germany and beyond.',
    url: 'https://www.utktech.shop',
    siteName: 'DeutschFIT',
    images: [
      {
        url: '/images/berlin-landmarks.png',
        width: 1586,
        height: 992,
        alt: 'DeutschFIT German Coaching — Study, Work & Build a Career in Germany',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeutschFIT | Learn German, Open Opportunities in Europe',
    description:
      'Personalized German coaching by Utkal Das for Goethe, ÖSD, TestDaF, and career opportunities in Europe.',
    images: ['/images/berlin-landmarks.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%239B3326'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='48' font-weight='bold' fill='%23FFFFFF'>D!</text></svg>"
        />
      </head>
      <body className="bg-[#F9F5F2] text-body antialiased selection:bg-maroon/20 selection:text-maroon-dark">
        {children}
      </body>
    </html>
  );
}
