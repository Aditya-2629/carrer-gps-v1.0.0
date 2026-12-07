'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

const QUICK_PROMPTS = [
  {
    id: 'what-is',
    label: 'What is Career GPS?',
    answer:
      'Career GPS is Crafture\u2019s AI career assessment. It looks at your resume, LinkedIn, and recent applications, finds the exact stage where your search stalls, and gives you a clear fix-it plan \u2014 Assess, Diagnose, Optimise, Execute, Improve.',
  },
  {
    id: 'audit',
    label: 'How does the 100+ parameter audit work?',
    answer:
      'We compare your resume and LinkedIn against 90+ real, live US job descriptions in your field \u2014 not generic templates. The audit checks the things recruiters and hiring software actually screen for: missing skills, weak STAR method resume bullets, formatting issues, and LinkedIn visibility.',
  },
  {
    id: 'visa',
    label: 'OPT/H-1B support?',
    answer:
      'Yes. Career GPS is built for OPT, H-1B, and US citizen job seekers alike. The audit flags visa-friendly phrasing and targeting so your applications land with the right employers, and the 1:1 calls cover work-authorization questions too.',
  },
  {
    id: 'free',
    label: 'Is the first report really free?',
    answer:
      'Yes \u2014 your first Career Check is free, with no credit card. You get your match score, missing skills, STAR bullet fixes, and your 7-day plus 30/60/90 day career roadmap.',
  },
];

const GREETING =
  'Hi, I\u2019m the Crafture Career GPS Assistant. Ask me how the assessment works, or jump straight to your free report \u2014 I\u2019ll point you the right way.';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }]);
  const messagesEndRef = useRef(null);
  const launcherRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open ]);

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, open]);

  const ask = (prompt) => {
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: prompt.label },
      { from: 'bot', text: prompt.answer },
    ]);
  };

  return (
    <div className="chat-widget" aria-label="Crafture Career GPS Assistant">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-panel"
            className="chat-panel"
            role="dialog"
            aria-label="Crafture Career GPS Assistant chat"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="chat-panel-header">
              <span className="chat-avatar" aria-hidden="true">C</span>
              <div className="chat-header-text">
                <span className="chat-title">Crafture Career GPS Assistant</span>
                <span className="chat-subtitle">
                  <span className="chat-online-dot" aria-hidden="true" />
                  Guided assistant &middot; replies instantly
                </span>
              </div>
              <button
                type="button"
                className="chat-close-btn"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="chat-messages" aria-live="polite">
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-msg chat-msg-${msg.from}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-chips" aria-label="Quick questions">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  className="chat-chip"
                  onClick={() => ask(prompt)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <div className="chat-cta-row">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm chat-cta-primary">
                Start Free Report
              </a>
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm chat-cta-secondary">
                Book 1:1 Call
              </a>
            </div>

            <p className="chat-disclaimer">
              A guided assistant with instant answers &mdash; not a live human chat. For a real conversation, book a free 1:1 call.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-label={open ? 'Close Career GPS Assistant' : 'Open Career GPS Assistant'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <>
            <span className="chat-launcher-dot" aria-hidden="true" />
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="chat-launcher-label">Ask Career GPS</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
