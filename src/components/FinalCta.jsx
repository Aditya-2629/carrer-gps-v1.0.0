import Icon from './Icons';
import FoldedCareerMap from './FoldedCareerMap';
import { appUrl } from './navigation';

export default function FinalCta() {
  return (
    <section className="closing" id="finalcta" aria-labelledby="closing-title">
      <div className="wrap closing-inner">
        <div className="closing-copy">
          <h2 id="closing-title">
            Find your <em>next move.</em>
          </h2>
          <p>Get your Career GPS score, see which skills your target roles call for, and leave with a 7-day action plan.</p>
          <a className="button primary" href={appUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="compass" />
            Start my free check
          </a>
          <small>2 minutes · No credit card needed</small>
        </div>
        <FoldedCareerMap />
      </div>
    </section>
  );
}
