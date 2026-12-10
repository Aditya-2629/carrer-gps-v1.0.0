const siteUrl = 'https://www.crafture.me';

export default function sitemap() {
  return ['/', '/product/career-gps', '/product/networker', '/about'].map(path => ({
    url: new URL(path, siteUrl).href,
  }));
}
