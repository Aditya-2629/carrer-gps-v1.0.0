const companies = [
  { name: 'Google', src: '/assets/images/logos/google.svg' },
  { name: 'Amazon', src: '/assets/images/logos/amazon.svg' },
  { name: 'Meta', src: '/assets/images/logos/meta.svg' },
  { name: 'Netflix', src: '/assets/images/logos/netflix.svg' },
  { name: 'Microsoft', src: '/assets/images/logos/microsoft.svg' },
  { name: 'Airbnb', src: '/assets/images/logos/airbnb.svg' },
  { name: 'Spotify', src: '/assets/images/logos/spotify.svg' },
  { name: 'Tesla', src: '/assets/images/logos/tesla.svg' },
  { name: 'Bloomberg', src: '/assets/images/logos/bloomberg.svg' },
  { name: 'Adobe', src: '/assets/images/logos/adobe.svg' },
];

export default function CompanyMarquee() {
  return (
    <aside
      className="companies wrap"
      aria-label="Companies mentioned in Crafture job seeker outcomes"
    >
      <p>Companies where Crafture job seekers have interviewed or received offers</p>
      <div className="marquee-viewport">
        <ul className="marquee-track">
          {[...companies, ...companies].map((company, idx) => (
            <li
              key={`${company.name}-${idx}`}
              aria-hidden={idx >= companies.length ? 'true' : undefined}
              className="marquee-item"
            >
              <img
                src={company.src}
                alt={idx < companies.length ? company.name : ''}
                height="24"
                loading="lazy"
                className="company-logo-svg"
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
