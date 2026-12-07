'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';

export default function ComparisonSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const [boxWidth, setBoxWidth] = useState(900);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setBoxWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handlePointerDown = (e) => {
    isDragging.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
    handleMove(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e) => {
    isDragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {}
  };

  const handlePointerCancel = () => {
    isDragging.current = false;
  };

  return (
    <section className="section slider-section" id="beforeafter" aria-labelledby="slider-heading">
      <div className="container">

        <div className="section-intro text-center">
          <div className="badge badge-emerald">Before &amp; After · STAR Method Resume</div>
          <h2 className="section-heading" id="slider-heading">
            From a vague line to a <span className="gradient-text">STAR story.</span>
          </h2>
          <p className="section-subtext">
            Drag the green line left or right to see the same bullet before and after the STAR rewrite — the
            version a recruiter can actually picture.
          </p>
        </div>

        <div className="slider-labels-header">
          <span className="label-manual text-crimson">Before · Weak Bullet</span>
          <span className="label-auto text-emerald">After · STAR Rewrite</span>
        </div>

        <div
          className="interactive-slider-box"
          id="comparisonSliderBox"
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{ touchAction: 'pan-y' }}
        >

          <div className="slider-panel panel-before">
            <div className="panel-inner">
              <div className="panel-badge-wrap">
                <span className="badge badge-crimson-sm">WEAK BULLET</span>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.75)',
                  border: '1px solid var(--crimson-border)',
                  borderRadius: '14px',
                  padding: '18px 20px',
                  margin: '16px 0',
                }}
              >
                <p style={{ fontSize: '1.02rem', lineHeight: 1.6, color: 'var(--text-primary)', fontStyle: 'italic' }}>
                  &ldquo;Helped the team with customer reports and fixed dashboard bugs.&rdquo;
                </p>
              </div>
              <div className="panel-checklist">
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">No clear result</h4>
                    <p className="item-text">What actually improved? A recruiter cannot tell.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Vague verbs</h4>
                    <p className="item-text">&ldquo;Helped&rdquo; and &ldquo;fixed&rdquo; hide what you really did.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">No keywords</h4>
                    <p className="item-text">Nothing here matches what the job post asks for.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Easy to skip</h4>
                    <p className="item-text">Reads like every other resume in the pile.</p>
                  </div>
                </div>
              </div>
              <div className="panel-footer-note text-crimson">
                ⚠️ A bullet like this gets skimmed, not remembered
              </div>
            </div>
          </div>

          <div
            className="slider-panel panel-after"
            id="sliderAfterPanel"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <div className="panel-inner">
              <div className="panel-badge-wrap">
                <span className="badge badge-emerald-sm">STAR METHOD FIX</span>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.75)',
                  border: '1px solid var(--mint-border)',
                  borderRadius: '14px',
                  padding: '18px 20px',
                  margin: '16px 0',
                }}
              >
                <p style={{ fontSize: '1.02rem', lineHeight: 1.6, color: 'var(--text-primary)', fontStyle: 'italic' }}>
                  &ldquo;Rebuilt weekly customer reports in SQL so product managers could spot drop-offs faster —
                  cutting report prep from a full day to under an hour.&rdquo;
                </p>
              </div>
              <div className="panel-checklist">
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">S — Situation</h4>
                    <p className="item-text">Weekly reports took a full day to prepare.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">T — Task</h4>
                    <p className="item-text">Make reporting faster and easier to act on.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">A — Action</h4>
                    <p className="item-text">Rebuilt the reports in SQL with cleaner logic.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">R — Result</h4>
                    <p className="item-text">Prep time fell to under an hour, every week.</p>
                  </div>
                </div>
              </div>
              <div className="panel-footer-note text-emerald">
                ✅ Same experience — told so a recruiter can see the value
              </div>
            </div>
          </div>

          <div
            className="slider-drag-handle"
            id="sliderDragHandle"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="slider-divider-line"></div>
            <div className="slider-handle-knob">
              <span>⇄</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
