'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Horizon3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    const w = container.clientWidth || 1000;
    const h = container.clientHeight || 320;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 40);
    camera.position.set(0, 2.2, 6.2);
    camera.lookAt(0, 0.2, 0);

    // Architectural topographic wave mesh
    const cols = 42;
    const rows = 20;
    const planeGeo = new THREE.PlaneGeometry(16, 7, cols, rows);
    planeGeo.rotateX(-Math.PI / 2);
    const basePos = planeGeo.attributes.position.array.slice();

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7cb88b,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const waveMesh = new THREE.Mesh(planeGeo, wireMat);
    waveMesh.position.y = -0.7;
    scene.add(waveMesh);

    // Rising career beacon particles
    const count = 26;
    const ptsGeo = new THREE.BufferGeometry();
    const ptsPos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      ptsPos[i * 3] = (Math.sin(i * 17.3) * 0.5 + (i / count - 0.5)) * 11;
      ptsPos[i * 3 + 1] = (i % 5) * 0.45 - 0.5;
      ptsPos[i * 3 + 2] = Math.cos(i * 9.1) * 2.6;
    }
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(ptsPos, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xff8f4d,
      size: 0.08,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    scene.add(particles);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = Math.max(100, entry.contentRect.width);
        const nh = Math.max(100, entry.contentRect.height);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh, false);
      }
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();

      const arr = planeGeo.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const x = basePos[i];
        const z = basePos[i + 2];
        arr[i + 1] = Math.sin(x * 0.55 + t * 0.7) * 0.32 + Math.cos(z * 0.8 + t * 0.5) * 0.22;
      }
      planeGeo.attributes.position.needsUpdate = true;

      const pArr = ptsGeo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        pArr[i * 3 + 1] += 0.006;
        if (pArr[i * 3 + 1] > 2.2) pArr[i * 3 + 1] = -0.8;
      }
      ptsGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
      if (canvasCleanup(renderer, container)) {
        // cleaned up
      }
    };
  }, []);

  return <div ref={containerRef} className="horizon-3d" aria-hidden="true" />;
}

function canvasCleanup(renderer, container) {
  if (renderer.domElement && renderer.domElement.parentNode === container) {
    container.removeChild(renderer.domElement);
    return true;
  }
  return false;
}
