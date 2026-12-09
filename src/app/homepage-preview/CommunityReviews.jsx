import styles from './community-reviews.module.css';

const reviews = [
  {
    "quote": "Very good service and excellent support. I really like the weekly discussions with the Crafture team. I’ve had a great experience with Crafture so far.",
    "author": "Hari Duraidhayalu",
    "profile": "https://www.google.com/maps/contrib/118319777645624714709/reviews?hl=en-IN"
  },
  {
    "quote": "I had a positive experience with Crafture. The support, communication, and career guidance were all really good. Definitely recommend their service!",
    "author": "Manasa Gayathri Jagarlamudi",
    "profile": "https://www.google.com/maps/contrib/116678909707237294020/reviews?hl=en-IN"
  },
  {
    "quote": "Very good service and excellent support. They helped me understand what I was missing in my job search and gave me clear guidance to improve.",
    "author": "Rudrani V",
    "profile": "https://www.google.com/maps/contrib/111656046378392026465/reviews?hl=en-IN"
  },
  {
    "quote": "I’ve had a great experience with Crafture so far. The weekly detailed discussions make a big difference because I always know what I should focus on next in my job search.",
    "author": "Alekya",
    "profile": "https://www.google.com/maps/contrib/105274928390625510121/reviews?hl=en-IN"
  },
  {
    "quote": "Really happy with Crafture’s service. They helped me improve my resume and guided me throughout my job search. Very supportive and professional team.",
    "author": "Swapnil Jadhav",
    "profile": "https://www.google.com/maps/contrib/114371167551401716595/reviews?hl=en-IN"
  }
];

export default function CommunityReviews() {
  return (
    <section id="community" className={styles.section} aria-labelledby="crafture-community">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>COMMUNITY</p>
        <h2 id="crafture-community">Hear from our community</h2>
        <p className={styles.intro}>What job seekers have shared about working with Crafture.</p>
        <p className={styles.sourceNote}>Draft: quotes restored from the earlier site. One is visible on Google; the other four are awaiting source confirmation.</p>
        <ul className={styles.reviews} tabIndex={0} aria-label="Community feedback, scroll for more">
          {reviews.map(({quote,author,profile})=>(
            <li className={styles.card} key={profile}>
              <blockquote>{quote}</blockquote>
              <div className={styles.byline}>
                <strong>{author}</strong>
                <small>{profile.includes('/118319777645624714709/') ? 'Review visible on Google' : 'Draft · source not confirmed'}</small>
                <a href={profile} aria-label={'Google Maps profile for '+author}>Google Maps profile <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
