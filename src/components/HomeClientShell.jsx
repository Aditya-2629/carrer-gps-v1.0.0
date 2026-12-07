'use client';

import React from 'react';

/*
 * HomeClientShell — plain passthrough wrapper.
 * The IntroSplash (3.6s timed splash + 0.75s scale reveal) was removed so
 * first paint / LCP is instant: the hero renders on the first frame with no
 * gate. IntroSplash.jsx is left in the repo, unused, in case it is ever
 * wanted back — nothing imports it now.
 */
export default function HomeClientShell({ children }) {
  return <div className="app-container">{children}</div>;
}
