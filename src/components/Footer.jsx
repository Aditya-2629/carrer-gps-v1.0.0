import { primaryLinks, extraLinks } from './navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a className="footer-wordmark" href="#hero" aria-label="Crafture Career GPS, back to top">
            <img
              src="/assets/images/crafture-logo.png"
              width="200"
              height="67"
              loading="lazy"
              alt="Crafture — Your journey to excellence starts here"
              className="logo-light"
            />
            <img
              src="/assets/images/crafture-logo-dark.webp"
              width="200"
              height="67"
              loading="lazy"
              alt="Crafture — Your journey to excellence starts here"
              className="logo-dark"
            />
          </a>
          <nav aria-label="Footer">
            {[...primaryLinks, ...extraLinks].map(([id, text]) => (
              <a key={id} href={'#' + id}>
                {text}
              </a>
            ))}
          </nav>
        </div>
        <small>© 2026 Crafture Inc. All rights reserved.</small>
      </div>
    </footer>
  );
}
