import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'Timora — Staff Management Software for Growing Teams',
    template: '%s | Timora',
  },
  description:
    'Timora is a simple, modern staff management SaaS. Plan rotas, track time, manage leave and keep HR records in one place.',
  metadataBase: new URL('https://timora.co.uk'),
  openGraph: {
    title: 'Timora — Staff Management, Sorted',
    description: 'Rotas, time tracking, leave and HR admin in one tidy SaaS.',
    url: 'https://timora.co.uk',
    siteName: 'Timora',
    locale: 'en_GB',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
