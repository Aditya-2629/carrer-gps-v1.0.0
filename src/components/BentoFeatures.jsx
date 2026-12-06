'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const ROLE_DATA = {
  'Data Analyst': {
    score: 91,
    missing: ['SQL Window Functions', 'Power BI / Tableau', 'A/B Testing'],
  },
  'Software Engineer': {
    score: 94,
    missing: ['TypeScript', 'CI/CD Pipelines', 'System Design'],
  },
  'Product Manager': {
    score: 89,
    missing: ['Go-to-Market', 'User Retention', 'Roadmap Ownership'],
  },
};

const SKILL_NOTES = {
  'SQL Window Functions': 'Appears in 68% of US Data Analyst job posts—add it to a project bullet.',
  'Power BI / Tableau': 'Move out of your skills list and pair with a stakeholder reporting outcome.',
  'A/B Testing': 'Hiring managers look for experiment design and conversion lift metrics.',
  TypeScript: 'Include production TypeScript scale or strict-typing migration outcomes.',
  'CI/CD Pipelines': 'Show build speedups, automated checks, or release reliability wins.',
  'System Design': 'Highlight latency, throughput, or architecture tradeoffs you owned.',
  'Go-to-Market': 'Tie feature launches directly to adoption or pipeline metrics.',
  'User Retention': 'Quantify cohort retention or churn reduction across quarters.',
  'Roadmap Ownership': 'Show how you prioritized engineering bandwidth against revenue goals.',
};

const GUARD_BADGES = [
  {
    label: 'AI Buzzwords',
    level: 'Flagged: 4 clichés',
    tip: 'Removes stiff words like "synergy" or "spearheaded" that sound robotic to US recruiters.',
  },
  {
    label: 'Repeated Verbs',
    level: 'Flagged: 5 repeats',
    tip: 'Flags bullets that start with "Managed" or "Helped" five times in a row.',
  },
  {
    label: 'STAR Check',
    level: '3 bullets missing outcome',
    tip: 'Checks that each bullet shows the task, your action, and the real outcome.',
  },
];

const FUNNEL_STAGES = [
  {
    label: 'Apps',
    rate: 100,
    fix: 'Day 1–2 Fix: Add top 6 missing skills from 90+ US JDs before sending more apps.',
  },
  {
    label: 'Screens',
    rate: 62,
    fix: 'Day 3–4 Fix: Update your LinkedIn headline and message the hiring manager directly.',
  },
  {
    label: 'Tech',
    rate: 38,
    fix: 'Day 5–6 Fix: Practice 5 real coding or role-specific problems using clear tradeoffs.',
  },
  {
    label: 'Final',
    rate: 22,
    fix: 'Day 7 Fix: Prepare 4 STAR Method stories for team fit and salary negotiation.',
  },
];

const tools = [
  ['target', 'Role match', 'Shows how your resume stacks up against 90+ US job posts for your target role.'],
  ['file', 'Resume bullets', 'Turns passive task bullets into outcome-driven STAR achievements.'],
  ['layers', 'Language check', 'Catches AI clichés and repeated verbs before a US recruiter filters you out.'],
  ['people', 'LinkedIn visibility', 'Aligns your headline and location with exact hiring-manager search queries.'],
  ['route', 'Search funnel', 'Pinpoints which interview stage is stalling and maps your 7-day fix.'],
];

function ScoreGauge({ score }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="score-gauge" aria-hidden="true">
      <svg viewBox="0 0 96 96" width="96" height="96">
        <circle cx="48" cy="48" r="44" className="gauge-ticks" />
        <circle cx="48" cy="48" r={radius} className="gauge-track" />
        <motion.circle
          cx="48"
          cy="48"
          r={radius}
          className="gauge-fill"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span className="gauge-center tabular-nums">{score}%</span>
    </div>
  );
}

function Choices({ labels, value, change }) {
  return (
    <div className="choices">
      {labels.map((label) => (
        <button
          key={label}
          type="button"
          aria-pressed={value === label}
          onClick={() => change(label)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default function BentoFeatures() {
  const [tool, setTool] = useState('Role match');
  const [role, setRole] = useState('Data Analyst');
  const [selectedSkill, setSelectedSkill] = useState('SQL Window Functions');
  const [bullet, setBullet] = useState('Original');
  const [guard, setGuard] = useState(GUARD_BADGES[0].label);
  const [profile, setProfile] = useState('Original');
  const [stage, setStage] = useState('Apps');
  const mascot = useMascot();

  const selectedRole = ROLE_DATA[role];
  const selectedGuard = GUARD_BADGES.find((g) => g.label === guard);
  const selectedStage = FUNNEL_STAGES.find((s) => s.label === stage);

  function selectTool(label, tip) {
    setTool(label);
    mascot?.explain({
      label,
      text: tip,
      pose: label === 'LinkedIn visibility' ? 'network' : 'compass',
    });
  }

  return (
    <section id="features" className="tinted">
      <div className="section wrap">
        <div className="section-head">
          <h2>
            Inside your <em>career check.</em>
          </h2>
          <p>
            Explore a sample report. Your own results will reflect your resume, LinkedIn profile,
            and target role.
          </p>
        </div>

        <div className="toolkit">
          <div className="tool-index" role="group" aria-label="Choose a sample tool">
            {tools.map(([icon, label, tip]) => {
              const active = tool === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectTool(label, tip)}
                >
                  {active && (
                    <motion.span
                      layoutId="active-tool-pill"
                      className="tool-active-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="tool-btn-inner">
                    <Icon name={icon} />
                    <span>{label}</span>
                    <Icon size={15} name="chevron" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="tool-paper">
            <div className="paper-bar">
              <span>CAREER GPS</span>
              <span>SAMPLE REPORT</span>
            </div>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                className="tool-body"
                key={tool}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {tool === 'Role match' && (
                  <>
                    <h3>How does your resume match the role?</h3>
                    <p>Choose a target role and tap a flagged skill to see why recruiters look for it.</p>
                    <div className="field">
                      <label htmlFor="target-role">Target role</label>
                      <select
                        id="target-role"
                        value={role}
                        onChange={(e) => {
                          const next = e.target.value;
                          setRole(next);
                          const data = ROLE_DATA[next];
                          setSelectedSkill(data.missing[0]);
                          mascot?.explain({
                            label: next,
                            text: `${data.score}% sample match. Notice ${data.missing[0]} and ${data.missing[1]}—we check if they appear in real work bullets.`,
                            pose: 'compass',
                          });
                        }}
                      >
                        {Object.keys(ROLE_DATA).map((name) => (
                          <option key={name}>{name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sample-result sample-role-grid" aria-live="polite">
                      <ScoreGauge score={selectedRole.score} />
                      <div className="role-detail-col">
                        <strong className="tabular-nums">
                          {selectedRole.score}% <small>sample match</small>
                        </strong>
                        <p>Skills to check in your experience</p>
                        <div className="tags" role="group" aria-label="Sample missing skills">
                          {selectedRole.missing.map((skill, idx) => (
                            <motion.button
                              key={`${role}-${skill}`}
                              type="button"
                              className="skill-tag-btn"
                              aria-pressed={selectedSkill === skill}
                              onClick={() => {
                                setSelectedSkill(skill);
                                mascot?.explain({
                                  label: skill,
                                  text: SKILL_NOTES[skill],
                                  pose: 'compass',
                                });
                              }}
                              initial={{ opacity: 0, scale: 0.92 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.2, delay: idx * 0.05 }}
                            >
                              {skill}
                            </motion.button>
                          ))}
                        </div>
                        {SKILL_NOTES[selectedSkill] && (
                          <p className="skill-note">{SKILL_NOTES[selectedSkill]}</p>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {tool === 'Resume bullets' && (
                  <>
                    <h3>Make an achievement specific.</h3>
                    <p>Compare a vague bullet with a rewrite using the STAR method.</p>
                    <Choices
                      labels={['Original', 'STAR rewrite']}
                      value={bullet}
                      change={(val) => {
                        setBullet(val);
                        mascot?.explain({
                          label: val,
                          text:
                            val === 'STAR rewrite'
                              ? 'Notice the difference: concrete tool (SQL), stakeholder (product managers), and measurable outcome.'
                              : 'Vague phrases like "helped the team" get skipped—switch to STAR rewrite to see the upgrade.',
                          pose: val === 'STAR rewrite' ? 'growth' : 'compass',
                        });
                      }}
                    />
                    <AnimatePresence initial={false} mode="wait">
                      <motion.blockquote
                        key={bullet}
                        className={`sample-quote ${bullet === 'STAR rewrite' ? 'is-upgraded' : ''}`}
                        initial={{ opacity: 0, x: bullet === 'STAR rewrite' ? 10 : -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        {bullet === 'Original'
                          ? '“Helped the team with customer reports and fixed dashboard bugs.”'
                          : '“Rebuilt weekly customer reports in SQL so product managers could spot drop-offs faster.”'}
                      </motion.blockquote>
                    </AnimatePresence>
                  </>
                )}

                {tool === 'Language check' && (
                  <>
                    <h3>Write the way you work.</h3>
                    <p>Check the language behind each bullet before you apply.</p>
                    <Choices
                      labels={GUARD_BADGES.map((g) => g.label)}
                      value={guard}
                      change={(val) => {
                        setGuard(val);
                        const found = GUARD_BADGES.find((g) => g.label === val);
                        mascot?.explain({
                          label: val,
                          text: found.tip,
                          pose: 'compass',
                        });
                      }}
                    />
                    <div className="sample-result" aria-live="polite">
                      <span className="guard-chip">{selectedGuard.level}</span>
                      <p>{selectedGuard.tip}</p>
                    </div>
                  </>
                )}

                {tool === 'LinkedIn visibility' && (
                  <>
                    <h3>Meet a recruiter’s search terms.</h3>
                    <p>See how titles and location settings affect a sample profile.</p>
                    <Choices
                      labels={['Original', 'Apply fix']}
                      value={profile}
                      change={(val) => {
                        setProfile(val);
                        mascot?.explain({
                          label: `LinkedIn · ${val}`,
                          text:
                            val === 'Apply fix'
                              ? 'Aligned with US hiring-manager searches so your profile appears in recruiter filters.'
                              : 'Generic titles and missing city tags hide qualified profiles from US recruiter searches.',
                          pose: 'network',
                        });
                      }}
                    />
                    <div className="sample-result" aria-live="polite">
                      <strong>
                        {profile === 'Original'
                          ? 'Generic title · City missing'
                          : 'Mid-level analyst · US remote or hybrid'}
                      </strong>
                      <div className="visibility-meter" aria-hidden="true">
                        <span>Recruiter search match</span>
                        <div className="meter-bar">
                          <motion.div
                            className="meter-fill"
                            animate={{ width: profile === 'Original' ? '34%' : '88%' }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      </div>
                      <p>Example hiring manager searches</p>
                      <ul>
                        <li>Data Analyst SQL Tableau</li>
                        <li>Product Analytics 3+ YOE</li>
                        <li>Reporting Analyst US Remote</li>
                      </ul>
                    </div>
                  </>
                )}

                {tool === 'Search funnel' && (
                  <>
                    <h3>Find your next action.</h3>
                    <p>Select the stage where your applications tend to stall.</p>
                    <Choices
                      labels={FUNNEL_STAGES.map((s) => s.label)}
                      value={stage}
                      change={(val) => {
                        setStage(val);
                        const st = FUNNEL_STAGES.find((s) => s.label === val);
                        mascot?.explain({
                          label: `${val} Stage`,
                          text: st.fix,
                          pose: 'compass',
                        });
                      }}
                    />
                    <div className="funnel-bars" aria-hidden="true">
                      {FUNNEL_STAGES.map((s) => (
                        <div key={s.label} className={`funnel-col ${s.label === stage ? 'is-selected' : ''}`}>
                          <div className="funnel-track">
                            <motion.div
                              className="funnel-fill"
                              initial={{ height: 0 }}
                              animate={{ height: `${s.rate}%` }}
                              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </div>
                          <small>{s.label}</small>
                        </div>
                      ))}
                    </div>
                    <p className="sample-result" aria-live="polite">
                      {selectedStage.fix}
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
