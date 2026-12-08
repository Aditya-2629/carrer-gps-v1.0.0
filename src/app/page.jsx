import CraftureHome from './homepage-preview/CraftureHome';

const title = 'Crafture | Career Tools for the U.S. Job Search';
const description = 'Find roles that fit, decide what to improve first, and reach out with a plan. Explore Career GPS and Networker from Crafture.';
const canonical = 'https://www.crafture.me/';
const logo = '/assets/images/crafture-logo.png';

export const metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, type: 'website', siteName: 'Crafture', images: [logo] },
  twitter: { card: 'summary', title, description, images: [logo] },
};

export default function HomePage() {
  return <CraftureHome />;
}
