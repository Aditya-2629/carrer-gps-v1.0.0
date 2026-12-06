import './globals.css';
import AppProviders from '../components/AppProviders';
import { siteUrl } from '../content/site';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Crafture Career GPS',
  icons: { icon: '/assets/images/logo.jpeg', apple: '/assets/images/logo.jpeg' },
};

export const viewport = {
  themeColor: '#fafbf6',
  colorScheme: 'only light',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/instrument-serif-italic.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
