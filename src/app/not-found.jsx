import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="section" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container text-center">
        <div className="badge badge-emerald" style={{ marginBottom: '16px' }}>
          <span className="pulse-dot" aria-hidden="true"></span>
          404 · Page Not Found
        </div>
        <h1 className="section-heading" style={{ marginBottom: '16px' }}>
          We couldn&apos;t find <span className="gradient-text">that page.</span>
        </h1>
        <p className="section-subtext" style={{ margin: '0 auto 32px' }}>
          The link may be broken or the page may have moved. Head back to Crafture Career GPS to check your job search.
        </p>
        <Link href="/" className="btn btn-primary btn-lg btn-shimmer">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
