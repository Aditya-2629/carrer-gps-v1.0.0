'use client';

import { MotionConfig } from 'framer-motion';
import { MascotProvider } from '../context/MascotContext';

export default function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <MascotProvider>{children}</MascotProvider>
    </MotionConfig>
  );
}
