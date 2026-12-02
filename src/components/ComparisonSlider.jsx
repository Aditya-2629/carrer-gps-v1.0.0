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
          <div className="badge badge-emerald">Before &amp; After</div>
          <h2 className="section-heading" id="slider-heading">
            Slide to see <span className="gradient-text">the difference.</span>
          </h2>
          <p className="section-subtext">
            Drag the green line left or right to compare searching alone vs. using Crafture Career GPS.
          </p>
        </div>

        <div className="slider-labels-header">
          <span className="label-manual text-crimson">Searching Alone (By Hand)</span>
          <span className="label-auto text-emerald">With Crafture Career GPS</span>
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
                <span className="badge badge-crimson-sm">DOING IT ALONE</span>
              </div>
              <div className="panel-checklist">
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Rewriting Your Resume</h4>
                    <p className="item-text">2+ hours of editing your resume by hand for every single job.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Sending Applications</h4>
                    <p className="item-text">Endless scrolling, copy-pasting, and filling out long forms.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Reaching Recruiters</h4>
                    <p className="item-text">You stop reaching out whenever you get busy with interviews.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="cross-icon">✕</span>
                  <div>
                    <h4 className="item-heading">Tracking Replies</h4>
                    <p className="item-text">Recruiter messages get buried and follow-ups are forgotten.</p>
                  </div>
                </div>
              </div>
              <div className="panel-footer-note text-crimson">
                ⚠️ Every time you pause, your job search loses momentum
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
                <span className="badge badge-emerald-sm">WITH CAREER GPS</span>
              </div>
              <div className="panel-checklist">
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">Tailored Resumes Fast</h4>
                    <p className="item-text">Your resume matches the exact job words in seconds.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">Consistent Applications</h4>
                    <p className="item-text">Apply to high-fit US jobs every single day without burnout.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">Always-On Outreach</h4>
                    <p className="item-text">Your job search keeps running even while you prep for calls.</p>
                  </div>
                </div>
                <div className="check-item">
                  <span className="check-icon text-emerald">✓</span>
                  <div>
                    <h4 className="item-heading">Clear Follow-Ups</h4>
                    <p className="item-text">Never miss a recruiter reply or forget to follow up.</p>
                  </div>
                </div>
              </div>
              <div className="panel-footer-note text-emerald">
                ✅ Follow your 7-Day &amp; 30/60/90 Action Plan until you land an offer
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
