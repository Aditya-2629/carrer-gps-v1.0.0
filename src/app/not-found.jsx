export const metadata = { title: 'Page not found | Crafture Career GPS', robots: { index: false } };
import Brand from '../components/Brand';

export default function NotFound() {
  return (
    <main className="not-found wrap">
      <Brand href="/" />
      <div className="not-found-grid">
        <div>
          <h1>
            Off the <em>map.</em>
          </h1>
          <p>This page may have moved. Head back to Career GPS to find your next step.</p>
          <a className="button primary" href="/">
            Back to Career GPS
          </a>
        </div>
        <img
          src="/assets/images/mascot-compass.webp"
          alt="Crafture guide checking a compass"
          width="220"
          height="211"
          className="not-found-mascot"
        />
      </div>
    </main>
  );
}
