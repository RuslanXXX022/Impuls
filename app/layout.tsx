import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Impuls | Студія здоров’я',
  description:
    'Здоровий рух, масаж та реабілітація в студії Impuls. Запишіться на консультацію та отримайте персональну програму.',
  metadataBase: new URL('https://example.com'),
  themeColor: '#1f7a8c',
  openGraph: {
    title: 'Impuls | Студія здоров’я',
    description:
      'Сучасні послуги масажу, ЛФК та фізичної терапії. Запис онлайн або телефоном.',
    url: 'https://example.com',
    siteName: 'Impuls',
    locale: 'uk_UA',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Impuls | Студія здоров’я',
    description:
      'Сучасні послуги масажу, ЛФК та фізичної терапії. Запис онлайн або телефоном.'
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg'
  },
  alternates: {
    canonical: '/' 
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#1f7a8c'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className="min-h-screen bg-slate-50 text-dark">
        {children}
      </body>
    </html>
  );
}
