export default function Brand({ href = '#hero' }) {
  return (
    <a className="brand" href={href} aria-label="Crafture Career GPS, home">
      <img
        src="/assets/images/crafture-logo.png"
        alt="Crafture"
        width="160"
        height="53"
        className="brand-logo-img logo-light"
      />
      <img
        src="/assets/images/crafture-logo-dark.webp"
        alt="Crafture"
        width="160"
        height="53"
        className="brand-logo-img logo-dark"
      />
      <span className="brand-product-tag">Career GPS</span>
    </a>
  );
}
