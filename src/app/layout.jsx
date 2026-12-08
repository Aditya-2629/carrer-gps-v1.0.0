import './globals.css';
import { ThemeProvider } from '../context/ThemeContext';

const siteUrl = 'https://www.crafture.me';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Crafture | Career Tools for the U.S. Job Search',
  description: 'Explore Career GPS and Networker, tools from Crafture for the U.S. job search.',
  authors: [{ name: 'Crafture Inc.' }],
  icons: {
    icon: '/assets/images/logo.jpeg',
    shortcut: '/assets/images/logo.jpeg',
    apple: '/assets/images/logo.jpeg',
  },
};

export const viewport = {
  themeColor: '#15803D',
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
