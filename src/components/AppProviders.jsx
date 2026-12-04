'use client';

import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '../context/ThemeContext';
import { MascotProvider } from '../context/MascotContext';

export default function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <MascotProvider>{children}</MascotProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
