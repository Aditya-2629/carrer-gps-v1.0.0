import { siteUrl } from '../content/site';

export default function sitemap() {

  return [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
