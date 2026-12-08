export default function sitemap() {
  const siteUrl = 'https://www.crafture.me';

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
