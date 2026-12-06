import Icon from './Icons';

export const diagnosticStages = [
  {
    label: 'Resume match',
    icon: 'file',
    question: 'Few callbacks',
    text: 'Compare your work history with the skills in your target job descriptions. Use a bullet from a real project to show where you applied a relevant skill.',
  },
  {
    label: 'Profile visibility',
    icon: 'people',
    question: 'Recruiters overlook your profile',
    text: 'Check the headline, location, and titles on your LinkedIn profile. Use terms recruiters search for and support them with specific outcomes from your work.',
  },
  {
    label: 'Interview progress',
    icon: 'flag',
    question: 'Interviews stall',
    text: 'Look back over 90 days of applications, screens, technical rounds, and final interviews. The stage where progress slows tells you what to practice next.',
  },
];

export default function DiagnosticFunnelVisual({ activeIndex, onSelect }) {
  const active = diagnosticStages[activeIndex];
  return (
    <figure className="diagnostic-model">
      <div className="model-heading">
        <Icon name="layers" size={17} /> Career check layers
      </div>
      <div className="model-stage">
        {diagnosticStages.map((stage, index) => (
          <div
            className="model-level"
            key={stage.label}
            style={{ '--level': index }}
            data-active={index === activeIndex}
          >
            <div className="model-plate" aria-hidden="true">
              <div className="plate-print">
                <Icon name={stage.icon} size={38} />
                <i />
                <i />
                <i />
              </div>
            </div>
            <button
              type="button"
              className="model-tag"
              aria-pressed={index === activeIndex}
              onClick={() => onSelect(index)}
            >
              {stage.label}
            </button>
          </div>
        ))}
      </div>
      <figcaption aria-live="polite">
        <span className="model-key" />
        Inspecting {active.label.toLowerCase()}
      </figcaption>
    </figure>
  );
}
