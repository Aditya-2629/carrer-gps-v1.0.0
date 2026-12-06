'use client';

let cachedSupport = null;

/**
 * Probe WebGL availability safely without invoking THREE.WebGLRenderer,
 * which logs console.error before throwing when WebGL is disabled.
 */
export function isWebGLAvailable() {
  if (cachedSupport !== null) return cachedSupport;
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    cachedSupport = Boolean(gl);
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    return cachedSupport;
  } catch {
    cachedSupport = false;
    return false;
  }
}
