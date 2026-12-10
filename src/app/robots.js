export default function robots() {
  const siteUrl = 'https://www.crafture.me';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
