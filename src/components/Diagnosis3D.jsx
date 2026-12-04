'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function Diagnosis3D({ activeIndex = 0, onSelect }) {
  const containerRef = useRef(null);
  const activeRef = useRef(activeIndex);
  const onSelectRef = useRef(onSelect);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallback(true);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    const w = container.clientWidth || 380;
    const h = container.clientHeight || 280;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 40);
    camera.position.set(3.4, 2.5, 4.2);
    camera.lookAt(0, 0.1, 0);

    const hemi = new THREE.HemisphereLight(0xe5f5df, 0x173a2b, 1.15);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xfff9ef, 1.7);
    dir.position.set(-3, 6, 4);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    // 3 architectural funnel plates representing Apps -> Profile -> Interviews
    const tiers = [
      { y: 0.92, radiusTop: 1.38, radiusBot: 1.18, height: 0.34, color: 0x306b4e },
      { y: 0.12, radiusTop: 1.04, radiusBot: 0.86, height: 0.34, color: 0x4b8767 },
      { y: -0.68, radiusTop: 0.72, radiusBot: 0.56, height: 0.34, color: 0x76a883 },
    ];

    const tierMeshes = [];
    const hitMeshes = [];

    tiers.forEach((tier, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: tier.color,
        roughness: 0.42,
        metalness: 0.12,
        flatShading: true,
      });
      const geo = new THREE.CylinderGeometry(tier.radiusTop, tier.radiusBot, tier.height, 6);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = tier.y;
      mesh.userData = { index: idx };

      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0xd9e5ad, transparent: true, opacity: 0.35 }),
      );
      mesh.add(edge);

      group.add(mesh);
      tierMeshes.push({ mesh, mat, baseY: tier.y, baseColor: tier.color });
      hitMeshes.push(mesh);
    });

    // Vertical calibration axis + two orbital surveyor rings
    const axisMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 2.7, 8),
      new THREE.MeshBasicMaterial({ color: 0x58b947, transparent: true, opacity: 0.38 }),
    );
    group.add(axisMesh);

    const orbitRingA = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.014, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0x529074, transparent: true, opacity: 0.35 }),
    );
    orbitRingA.rotation.x = Math.PI / 2.25;
    orbitRingA.rotation.y = 0.25;
    group.add(orbitRingA);

    const orbitRingB = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.012, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xff671b, transparent: true, opacity: 0.28 }),
    );
    orbitRingB.rotation.x = -Math.PI / 2.4;
    orbitRingB.rotation.z = 0.4;
    group.add(orbitRingB);

    // Flowing signal beads passing down the vertical axis
    const beads = [];
    const beadGeo = new THREE.SphereGeometry(0.065, 12, 12);
    for (let i = 0; i < 6; i++) {
      const bead = new THREE.Mesh(
        beadGeo,
        new THREE.MeshStandardMaterial({
          color: 0xff671b,
          emissive: 0xff5500,
          emissiveIntensity: 0.8,
        }),
      );
      beads.push({ mesh: bead, offset: i / 6 });
      group.add(bead);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoverX = 0;
    let hoverY = 0;

    const canvas = renderer.domElement;
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      hoverX = pointer.x * 0.25;
      hoverY = pointer.y * 0.15;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      canvas.style.cursor = hits.length ? 'pointer' : 'default';
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length) {
        onSelectRef.current?.(hits[0].object.userData.index);
      }
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('click', onClick);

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
      group.rotation.y += (t * 0.24 + hoverX - group.rotation.y) * 0.06;
      group.rotation.x += (hoverY - group.rotation.x) * 0.06;
      orbitRingA.rotation.z = t * 0.32;
      orbitRingB.rotation.z = -t * 0.42;

      const active = activeRef.current;
      tierMeshes.forEach((item, idx) => {
        const selected = idx === active;
        const targetScale = selected ? 1.09 : 0.96;
        item.mesh.scale.lerp(new THREE.Vector3(targetScale, 1, targetScale), 0.1);
        item.mesh.position.y = item.baseY + Math.sin(t * 1.8 + idx) * 0.03 + (selected ? 0.05 : 0);
        item.mat.emissive.setHex(selected ? 0xff671b : 0x000000);
        item.mat.emissiveIntensity = selected ? 0.35 + Math.sin(t * 4) * 0.1 : 0;
      });

      beads.forEach((b) => {
        const p = (t * 0.35 + b.offset) % 1;
        const yPos = 1.35 - p * 2.4;
        const rOrbit = (1.15 - p * 0.65) * 0.45;
        const ang = p * Math.PI * 3 + t;
        b.mesh.position.set(Math.cos(ang) * rOrbit, yPos, Math.sin(ang) * rOrbit);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('click', onClick);
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  if (fallback) {
    return (
      <div className="diagnosis-3d-fallback" aria-hidden="true">
        {['01 Resume & ATS Match', '02 Recruiter Screening', '03 Interview Conversion'].map((label, i) => (
          <div key={label} className={`diag-tier ${activeIndex === i ? 'active' : ''}`}>
            {label}
          </div>
        ))}
      </div>
    );
  }

  return <div ref={containerRef} className="diagnosis-3d-canvas" aria-hidden="true" />;
}
