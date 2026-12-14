import './globals.css';
import './brand-brief.css';
import SmoothPageScroll from './SmoothPageScroll';
import { ThemeProvider } from '../context/ThemeContext';

const siteUrl = 'https://www.crafture.me';
const title = 'Crafture | Job Search Workspace for Roles in the USA';
const description = 'Organize your job search in the USA with Crafture. Find what to improve with Career GPS and explore tools for recruiter outreach and follow-ups.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: 'Crafture' }],
  openGraph: {
    type: 'website',
    siteName: 'Crafture',
    images: [{ url: '/assets/images/crafture-logo.png', alt: 'Crafture' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/images/crafture-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/assets/images/logo.jpeg',
    shortcut: '/assets/images/logo.jpeg',
    apple: '/assets/images/logo.jpeg',
  },
};

export const viewport = {
  themeColor: '#f8fafc',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Crafture',
  url: siteUrl,
  logo: `${siteUrl}/assets/images/crafture-logo.png`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          as="video"
          href="/assets/crafture-mascot-transparent.webm"
          type="video/webm"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('careergps-theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body>
        <SmoothPageScroll />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
