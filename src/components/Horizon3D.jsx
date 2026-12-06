'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isWebGLAvailable } from './webglSupport';

export default function Horizon3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !isWebGLAvailable()) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    const heightAt = (x, z) => Math.sin(x * 0.55) * 0.32 + Math.cos(z * 0.8) * 0.22 - 0.7;

    // A surveying grid carries the hero's terrain language through to the last action.
    const vertices = [];
    for (let row = 0; row <= 20; row++) {
      for (let col = 0; col <= 42; col++) {
        const x = -8 + col * 16 / 42;
        const z = -3.5 + row * 7 / 20;
        if (col < 42) {
          const nx = x + 16 / 42;
          vertices.push(x, heightAt(x, z), z, nx, heightAt(nx, z), z);
        }
        if (row < 20) {
          const nz = z + 7 / 20;
          vertices.push(x, heightAt(x, z), z, x, heightAt(x, nz), nz);
        }
      }
    }
    const gridGeometry = new THREE.BufferGeometry();
    gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const gridMaterial = new THREE.LineBasicMaterial({ color: 0x7cb88b, transparent: true, opacity: 0.18 });
    scene.add(new THREE.LineSegments(gridGeometry, gridMaterial));

    const path = new THREE.CatmullRomCurve3([
      [-6, 2.2], [-3.5, 1.4], [-1.2, 1.8], [0.6, 0.2], [3.1, -0.5], [5.4, -2.5],
    ].map(([x, z]) => new THREE.Vector3(x, heightAt(x, z) + 0.06, z)));
    const routeGeometry = new THREE.TubeGeometry(path, 100, 0.018, 5, false);
    const routeMaterial = new THREE.MeshBasicMaterial({ color: 0xff985b, transparent: true, opacity: 0.32 });
    scene.add(new THREE.Mesh(routeGeometry, routeMaterial));

    let frame = 0;
    let visible = false;
    let elapsed = 0;
    let previousTime = 0;
    function requestRender() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
    }
    function render(now) {
      frame = 0;
      if (!visible || document.hidden) { previousTime = 0; return; }
      elapsed += previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
      previousTime = now;
      const progress = Math.min(elapsed / 1.8, 1);
      const ease = 1 - (1 - progress) ** 3;
      camera.position.set(0, 2.35 - ease * 0.15, 6.5 - ease * 0.3);
      camera.lookAt(0, 0.2, 0);
      gridMaterial.opacity = 0.18 * ease;
      routeMaterial.opacity = 0.32 * ease;
      renderer.render(scene, camera);
      if (progress < 1) requestRender();
    }
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      renderer.setSize(Math.max(1, width), Math.max(1, height));
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      requestRender();
    });
    resize.observe(container);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previousTime = 0;
      requestRender();
    });
    intersection.observe(container);
    const visibility = () => { previousTime = 0; requestRender(); };
    document.addEventListener('visibilitychange', visibility);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      gridGeometry.dispose();
      gridMaterial.dispose();
      routeGeometry.dispose();
      routeMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="horizon-3d" aria-hidden="true" />;
}
