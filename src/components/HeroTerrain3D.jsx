'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isWebGLAvailable } from './webglSupport';

import { TERRAIN_WAYPOINTS } from './terrainWaypoints';
import { buildTerracedRelief } from './terrainGeometry';

// Topographic height field matching scripts/render-terrain.py
function elevation(x, y) {
  const u = x + 0.22 * Math.sin(y * 2.3 + 0.5) + 0.18 * Math.sin(x * 2 - y) + 0.05 * Math.cos(4 * y + x);
  const v = y + 0.2 * Math.cos(x * 2 + y) + 0.09 * Math.sin(3.6 * x - y);
  const hill = (cx, cy, rx, ry, h) => h * Math.exp(-(((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2));
  return (
    0.12 +
    hill(1.02, 0.95, 1.12, 1.35, 1.72) +
    hill(-1.36, 0.8, 0.94, 1.47, 0.96) +
    hill(-0.67, -1.58, 1.65, 0.69, 0.39) +
    hill(0.3, -0.02, 1.59, 1.1, 0.34) +
    0.055 * Math.sin(2.7 * x + 1.3 * y) * Math.cos(y * 1.6)
  );
}

const ROUTE_KNOTS = [
  [-1.95, -1.75],
  [-1.57, -1.18],
  [-0.85, -1.05],
  [-0.27, -1.24],
  [0.24, -1.12],
  [0.32, -0.81],
  [-0.13, -0.37],
  [-0.23, -0.08],
  [0.08, 0.18],
  [0.74, 0.04],
  [1.31, -0.04],
  [1.63, 0.21],
  [1.52, 0.48],
  [1.12, 0.6],
  [0.98, 0.96],
];

const QUADRANTS = [
  // [name, sx (-1 left, +1 right), sz (-1 back/north, +1 front/south), delaySec, skyY, tiltX, tiltZ]
  { id: 'SW', sx: -1, sz: 1, delay: 0.0, skyY: 5.4, spreadX: -0.38, spreadZ: 0.38, tiltX: 0.16, tiltZ: -0.14 },
  { id: 'NW', sx: -1, sz: -1, delay: 0.16, skyY: 6.1, spreadX: -0.36, spreadZ: -0.36, tiltX: -0.15, tiltZ: -0.12 },
  { id: 'SE', sx: 1, sz: 1, delay: 0.32, skyY: 5.8, spreadX: 0.38, spreadZ: 0.36, tiltX: 0.14, tiltZ: 0.15 },
  { id: 'NE', sx: 1, sz: -1, delay: 0.48, skyY: 6.7, spreadX: 0.36, spreadZ: -0.38, tiltX: -0.14, tiltZ: 0.14 },
];

function easeOutCubic(x) {
  return 1 - (1 - x) ** 3;
}

export default function HeroTerrain3D({
  activeWaypoint,
  onSelectWaypoint,
  onReady,
  onFallback,
  resetSignal,
  dropSignal = 0,
  introRevealed = true,
}) {
  const containerRef = useRef(null);
  const activeIdRef = useRef(activeWaypoint);
  const requestRenderRef = useRef(() => {});
  const onSelectRef = useRef(onSelectWaypoint);
  const onReadyRef = useRef(onReady);
  const onFallbackRef = useRef(onFallback);
  const orbitRef = useRef({ targetAzimuth: 0.54, targetPolar: 0.96, azimuth: 0.54, polar: 0.96 });
  const dropStateRef = useRef({ startAt: 0, active: false });

  useEffect(() => {
    activeIdRef.current = activeWaypoint;
    const wp = TERRAIN_WAYPOINTS.find((w) => w.id === activeWaypoint);
    if (wp) {
      orbitRef.current.targetAzimuth = 0.44 + wp.t * 0.24;
      orbitRef.current.targetPolar = 0.97 - wp.t * 0.06;
      requestRenderRef.current();
    }
  }, [activeWaypoint]);

  useEffect(() => {
    orbitRef.current.targetAzimuth = 0.54;
    orbitRef.current.targetPolar = 0.96;
    requestRenderRef.current();
  }, [resetSignal]);

  useEffect(() => {
    if (introRevealed) {
      dropStateRef.current = { startAt: performance.now(), active: true };
      requestRenderRef.current();
    }
  }, [introRevealed, dropSignal]);

  useEffect(() => {
    onSelectRef.current = onSelectWaypoint;
    onReadyRef.current = onReady;
    onFallbackRef.current = onFallback;
  }, [onSelectWaypoint, onReady, onFallback]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !isWebGLAvailable()) {
      onFallbackRef.current?.();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default' });
    } catch {
      onFallbackRef.current?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 500;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    const lookTarget = new THREE.Vector3(0.04, 0.25, 0.0);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xd9ebd4, 0x1a3b2d, 1.08);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff8ea, 1.88);
    keyLight.position.set(-4.5, 8.2, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ce2a9, 0.72);
    rimLight.position.set(4.5, 5.0, -4.0);
    scene.add(rimLight);

    const world = new THREE.Group();
    scene.add(world);

    const HALF = 2.45;
    const STEP = 0.125;
    const lowCol = new THREE.Color(0x4c8a6e);
    const highCol = new THREE.Color(0xd9e5ad);

    const sampleSnappedHeight = (vx, vz) => {
      const by = -vz;
      const rawH = elevation(vx, by);
      const snappedH = Math.floor(rawH / STEP) * STEP + 0.02;
      return snappedH;
    };

    // Build 4 independent 3D quadrant blocks that fall from the sky and lock together
    const quadrantBlocks = [];
    const registerOpacityMat = (list, mat) => {
      mat.transparent = true;
      mat.opacity = 1;
      list.push(mat);
      return mat;
    };

    const Q_SIZE = HALF;

    // Precompute full route curve so we can slice its 3D segments cleanly into each of the 4 quadrants
    const splineVecs = ROUTE_KNOTS.map(([kx, ky]) => new THREE.Vector3(kx, elevation(kx, ky) + 0.055, -ky));
    const curve = new THREE.CatmullRomCurve3(splineVecs);
    const curveSamples = curve.getPoints(220);

    // Deterministic tree positions
    let seed = 524;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const treeClusters = [
      [-1.65, 0.9],
      [-1.95, -0.55],
      [-0.92, 0.08],
      [0.14, -1.88],
      [1.85, -1.23],
      [0.12, 1.91],
      [2.0, 1.48],
    ];
    const routeSamples2D = ROUTE_KNOTS.map(([kx, ky]) => new THREE.Vector2(kx, ky));
    const generatedTrees = [];
    treeClusters.forEach(([bx, by]) => {
      const count = 4 + Math.floor(rand() * 4);
      for (let i = 0; i < count; i++) {
        const tx = bx + (rand() - 0.5) * 0.56;
        const ty = by + (rand() - 0.5) * 0.64;
        if (Math.abs(tx) > HALF - 0.2 || Math.abs(ty) > HALF - 0.2) continue;
        const tooClose = routeSamples2D.some((p) => (p.x - tx) ** 2 + (p.y - ty) ** 2 < 0.3 ** 2);
        if (tooClose) continue;
        generatedTrees.push({
          tx,
          tz: -ty,
          heightY: sampleSnappedHeight(tx, -ty),
          s: 0.2 + rand() * 0.18,
          matIdx: Math.floor(rand() * 3),
        });
      }
    });

    let flagGeo;
    let flagBasePos;
    const pineColors = [0x2c6753, 0x416d51, 0x407355];

    QUADRANTS.forEach((q) => {
      const blockGroup = new THREE.Group();
      const mats = [];

      const centerX = q.sx * (HALF / 2);
      const centerZ = q.sz * (HALF / 2);

      // 1. Evergreen base slab for this quadrant
      const baseMat = registerOpacityMat(
        mats,
        new THREE.MeshStandardMaterial({ color: 0x265342, roughness: 0.72, metalness: 0.05 }),
      );
      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(Q_SIZE, 0.28, Q_SIZE), baseMat);
      baseMesh.position.set(centerX, -0.14, centerZ);
      baseMesh.receiveShadow = true;
      baseMesh.castShadow = true;
      blockGroup.add(baseMesh);

      // 2. Stepped contour relief mesh for this quadrant
      const geo = buildTerracedRelief({
        centerX, centerZ, size: Q_SIZE, step: STEP, lowColor: lowCol, highColor: highCol,
        heightAt: (x, z) => elevation(x, -z),
      });

      const terrainMat = registerOpacityMat(
        mats,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.7,
          metalness: 0.02,
          flatShading: true,
        }),
      );
      const terrainMesh = new THREE.Mesh(geo, terrainMat);
      terrainMesh.castShadow = true;
      terrainMesh.receiveShadow = true;
      blockGroup.add(terrainMesh);

      // 4. Local pine trees inside this quadrant
      const barkMat = registerOpacityMat(
        mats,
        new THREE.MeshStandardMaterial({ color: 0x615e43, roughness: 0.85 }),
      );
      const qPineMats = pineColors.map((hex) =>
        registerOpacityMat(mats, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.72, flatShading: true })),
      );
      generatedTrees.forEach((tr) => {
        const belongsX = q.sx < 0 ? tr.tx < 0 : tr.tx >= 0;
        const belongsZ = q.sz < 0 ? tr.tz < 0 : tr.tz >= 0;
        if (!belongsX || !belongsZ) return;

        const tree = new THREE.Group();
        tree.position.set(tr.tx, tr.heightY, tr.tz);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(tr.s * 0.06, tr.s * 0.08, tr.s * 0.22, 6), barkMat);
        trunk.position.y = tr.s * 0.11;
        trunk.castShadow = true;
        tree.add(trunk);

        const pMat = qPineMats[tr.matIdx];
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(tr.s * 0.27, tr.s * 0.6, 7), pMat);
        c1.position.y = tr.s * 0.44;
        c1.castShadow = true;
        tree.add(c1);

        const c2 = new THREE.Mesh(new THREE.ConeGeometry(tr.s * 0.2, tr.s * 0.55, 7), pMat);
        c2.position.y = tr.s * 0.68;
        c2.castShadow = true;
        tree.add(c2);

        blockGroup.add(tree);
      });

      // 5. Slice orange 3D route segments falling within this quadrant
      const trailMat = registerOpacityMat(
        mats,
        new THREE.MeshStandardMaterial({
          color: 0xff671b,
          emissive: 0xff5500,
          emissiveIntensity: 0.2,
          roughness: 0.38,
          metalness: 0.08,
        }),
      );
      let segmentPts = [];
      const flushSegment = () => {
        if (segmentPts.length >= 2) {
          const segCurve = new THREE.CatmullRomCurve3(segmentPts);
          const segGeo = new THREE.TubeGeometry(segCurve, Math.max(8, segmentPts.length * 2), 0.043, 8, false);
          const segMesh = new THREE.Mesh(segGeo, trailMat);
          segMesh.castShadow = true;
          blockGroup.add(segMesh);
        }
        segmentPts = [];
      };
      curveSamples.forEach((pt) => {
        const inX = q.sx < 0 ? pt.x <= 0.02 : pt.x >= -0.02;
        const inZ = q.sz < 0 ? pt.z <= 0.02 : pt.z >= -0.02;
        if (inX && inZ) {
          segmentPts.push(pt.clone());
        } else {
          flushSegment();
        }
      });
      flushSegment();

      // 6. Start ring on SW quadrant; Summit flagpole on NE quadrant
      const porcelainMat = registerOpacityMat(
        mats,
        new THREE.MeshStandardMaterial({ color: 0xfff2ca, roughness: 0.35 }),
      );
      if (q.id === 'SW') {
        const startPt = curve.getPointAt(0);
        const startRing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 28), porcelainMat);
        startRing.position.set(startPt.x, startPt.y - 0.01, startPt.z);
        startRing.castShadow = true;
        blockGroup.add(startRing);

        const startCore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.075, 24), trailMat);
        startCore.position.set(startPt.x, startPt.y, startPt.z);
        blockGroup.add(startCore);
      }

      if (q.id === 'NE') {
        const endPt = curve.getPointAt(1);
        const summitBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 28), porcelainMat);
        summitBase.position.set(endPt.x, endPt.y - 0.01, endPt.z);
        blockGroup.add(summitBase);

        const poleMat = registerOpacityMat(
          mats,
          new THREE.MeshStandardMaterial({ color: 0x243d37, roughness: 0.4, metalness: 0.3 }),
        );
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.88, 12), poleMat);
        pole.position.set(endPt.x, endPt.y + 0.42, endPt.z);
        pole.castShadow = true;
        blockGroup.add(pole);

        flagGeo = new THREE.PlaneGeometry(0.52, 0.26, 12, 4);
        flagGeo.translate(0.26, 0, 0);
        flagBasePos = flagGeo.attributes.position.array.slice();
        const flagMat = registerOpacityMat(
          mats,
          new THREE.MeshStandardMaterial({
            color: 0xff671b,
            emissive: 0xff5500,
            emissiveIntensity: 0.16,
            roughness: 0.45,
            side: THREE.DoubleSide,
          }),
        );
        const flagMesh = new THREE.Mesh(flagGeo, flagMat);
        flagMesh.position.set(endPt.x, endPt.y + 0.72, endPt.z);
        flagMesh.rotation.y = 0.2;
        flagMesh.castShadow = true;
        blockGroup.add(flagMesh);
      }

      world.add(blockGroup);
      quadrantBlocks.push({ config: q, group: blockGroup, mats });
    });

    // Seam-fusion glow cross & shockwave ring when the 4 blocks lock together
    const seamMat = new THREE.MeshBasicMaterial({
      color: 0x9ce2a9,
      transparent: true,
      depthWrite: false,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const seamX = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, 0.05), seamMat);
    seamX.rotation.x = -Math.PI / 2;
    seamX.position.y = 1.95;
    const seamZ = new THREE.Mesh(new THREE.PlaneGeometry(0.05, HALF * 2), seamMat);
    seamZ.rotation.x = -Math.PI / 2;
    seamZ.position.y = 1.95;
    world.add(seamX);
    world.add(seamZ);

    const shockRingMat = new THREE.MeshBasicMaterial({
      color: 0x58b947,
      transparent: true,
      depthWrite: false,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const shockRing = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.48, 48), shockRingMat);
    shockRing.rotation.x = -Math.PI / 2;
    shockRing.position.y = 0.04;
    world.add(shockRing);

    // Subtle 3D Compass Rose beside SW corner
    const compassGroup = new THREE.Group();
    compassGroup.position.set(-2.05, 0.42, 2.05);
    const compassRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.02, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0x174c38, roughness: 0.35, metalness: 0.3 }),
    );
    compassRing.rotation.x = Math.PI / 2;
    compassGroup.add(compassRing);
    const needleNorth = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.19, 4),
      new THREE.MeshStandardMaterial({ color: 0xff671b, roughness: 0.4 }),
    );
    needleNorth.rotation.x = -Math.PI / 2;
    needleNorth.position.z = -0.09;
    compassGroup.add(needleNorth);
    const needleSouth = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.19, 4),
      new THREE.MeshStandardMaterial({ color: 0xd9e5ad, roughness: 0.5 }),
    );
    needleSouth.rotation.x = Math.PI / 2;
    needleSouth.position.z = 0.09;
    compassGroup.add(needleSouth);
    world.add(compassGroup);

    // Animated traveling beacon & interactive waypoints (appear once blocks assemble)
    const overlaysGroup = new THREE.Group();
    world.add(overlaysGroup);

    const beaconGroup = new THREE.Group();
    const beaconOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.078, 18, 18),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xff671b,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      }),
    );
    beaconGroup.add(beaconOrb);
    const beaconHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.1, 0.155, 28),
      new THREE.MeshBasicMaterial({
        color: 0xff671b,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
        side: THREE.DoubleSide,
      }),
    );
    beaconHalo.rotation.x = -Math.PI / 2;
    beaconGroup.add(beaconHalo);
    overlaysGroup.add(beaconGroup);

    const waypointMeshes = [];
    const pinHitMeshes = [];
    TERRAIN_WAYPOINTS.forEach((wp) => {
      const pt = curve.getPointAt(wp.t);
      const group = new THREE.Group();
      group.position.set(pt.x, pt.y + 0.18, pt.z);
      group.userData = { waypointId: wp.id };

      const pinHead = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.095, 0),
        new THREE.MeshStandardMaterial({
          color: 0xfafbf6,
          emissive: 0x174c38,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.2,
        }),
      );
      pinHead.castShadow = true;
      pinHead.userData = { waypointId: wp.id };
      group.add(pinHead);

      const pulseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.12, 0.16, 24),
        new THREE.MeshBasicMaterial({
          color: 0xff671b,
          transparent: true,
          depthWrite: false,
          opacity: 0.55,
          side: THREE.DoubleSide,
        }),
      );
      pulseRing.rotation.x = -Math.PI / 2;
      pulseRing.position.y = -0.13;
      group.add(pulseRing);

      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitMesh.userData = { waypointId: wp.id };
      group.add(hitMesh);

      overlaysGroup.add(group);
      waypointMeshes.push({ id: wp.id, group, pinHead, pulseRing, baseY: pt.y + 0.18 });
      pinHitMeshes.push(hitMesh);
    });

    // Pointer interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const canvas = renderer.domElement;
    let gesture = null;

    function hitWaypoint(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((event.clientY - rect.top) / rect.height) * 2,
      );
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(pinHitMeshes, false)[0];
    }

    function onPointerDown(event) {
      if (gesture || !event.isPrimary || event.button !== 0) return;
      gesture = {
        id: event.pointerId, startX: event.clientX, startY: event.clientY,
        lastX: event.clientX, lastY: event.clientY, dragging: false,
      };
      canvas.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event) {
      if (!gesture) {
        if (event.pointerType !== 'mouse') return;
        const hit = hitWaypoint(event);
        orbitRef.current.targetAzimuth = 0.54 - pointer.x * 0.09;
        orbitRef.current.targetPolar = 0.96 - pointer.y * 0.06;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        requestRender();
        return;
      }
      if (event.pointerId !== gesture.id) return;
      if (!gesture.dragging) {
        const x = Math.abs(event.clientX - gesture.startX);
        const y = Math.abs(event.clientY - gesture.startY);
        if (Math.hypot(x, y) < 6 || (event.pointerType === 'touch' && y > x)) return;
        gesture.dragging = true;
      }
      const orbit = orbitRef.current;
      orbit.targetAzimuth = THREE.MathUtils.clamp(orbit.targetAzimuth - (event.clientX - gesture.lastX) * 0.0055, -0.25, 1.35);
      orbit.targetPolar = THREE.MathUtils.clamp(orbit.targetPolar - (event.clientY - gesture.lastY) * 0.004, 0.62, 1.18);
      gesture.lastX = event.clientX;
      gesture.lastY = event.clientY;
      requestRender();
    }

    function cancelGesture(event) {
      if (gesture?.id === event.pointerId) gesture = null;
    }

    function onPointerUp(event) {
      if (gesture?.id !== event.pointerId) return;
      const distance = Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY);
      if (!gesture.dragging && distance < 6) {
        const hit = hitWaypoint(event);
        if (hit) onSelectRef.current?.(hit.object.userData.waypointId);
      }
      cancelGesture(event);
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', cancelGesture);
    canvas.addEventListener('lostpointercapture', cancelGesture);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        requestRender();
      }
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) requestRender();
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    let rafId = 0;
    let firstFrameSent = false;
    let routeProgress = TERRAIN_WAYPOINTS[0].t;
    let lastFrameAt = 0;
    let lastDropAt = 0;
    const targetScaleVector = new THREE.Vector3();
    const beaconPoint = new THREE.Vector3();

    function requestRender() {
      if (!rafId && visible && !document.hidden) rafId = requestAnimationFrame(animate);
    }
    requestRenderRef.current = requestRender;
    const onVisibilityChange = () => {
      lastFrameAt = 0;
      if (!document.hidden) requestRender();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    function animate(now) {
      rafId = 0;
      if (!visible || document.hidden) return;
      // Frame-rate independent easing stays consistent on phones and high-refresh displays.
      const dt = lastFrameAt ? Math.min((now - lastFrameAt) / 1000, 0.05) : 1 / 60;
      lastFrameAt = now;
      const ease = 1 - Math.exp(-7 * dt);

      // Smooth camera orbit
      const o = orbitRef.current;
      o.azimuth += (o.targetAzimuth - o.azimuth) * ease;
      o.polar += (o.targetPolar - o.polar) * ease;
      const radius = 10.2;
      camera.position.set(
        Math.sin(o.azimuth) * Math.sin(o.polar) * radius,
        Math.cos(o.polar) * radius + 0.9,
        Math.cos(o.azimuth) * Math.sin(o.polar) * radius,
      );
      camera.lookAt(lookTarget);

      // 4-Block Sky-Drop Assembly Animation
      const drop = dropStateRef.current;
      const elapsedDrop = drop.active ? (performance.now() - drop.startAt) / 1000 : 0;
      if (drop.startAt !== lastDropAt) {
        lastDropAt = drop.startAt;
        routeProgress = TERRAIN_WAYPOINTS[0].t;
      }
      const fallDuration = 0.85;
      let allLanded = true;

      quadrantBlocks.forEach(({ config, group, mats }) => {
        if (!drop.active) {
          group.position.set(config.spreadX, config.skyY, config.spreadZ);
          mats.forEach((m) => {
            m.opacity = 0;
          });
          allLanded = false;
          return;
        }

        const localT = Math.max(0, Math.min(1, (elapsedDrop - config.delay) / fallDuration));
        if (localT < 1) allLanded = false;
        const p = easeOutCubic(localT);
        const inv = 1 - p;

        // Slight impact cushion bounce at the very end
        const settle = localT > 0.88 && localT < 1 ? Math.sin((localT - 0.88) * Math.PI * 8) * 0.035 : 0;
        group.position.set(
          config.spreadX * inv,
          config.skyY * inv + settle,
          config.spreadZ * inv,
        );
        group.rotation.set(config.tiltX * inv, 0, config.tiltZ * inv);
        const fade = Math.min(1, localT * 1.45);
        mats.forEach((m) => {
          m.opacity = fade;
          m.transparent = fade < 1;
          m.depthWrite = fade >= 1;
        });
      });

      // Brief seam glow & expanding base ring when all 4 blocks lock together (1.33s -> 2.05s)
      if (drop.active && elapsedDrop > 1.25 && elapsedDrop < 2.05) {
        const norm = (elapsedDrop - 1.25) / 0.8;
        const pulse = Math.sin(norm * Math.PI);
        seamMat.opacity = pulse * 0.3;
        shockRingMat.opacity = (1 - norm) * 0.45;
        const sr = 1 + norm * 0.38;
        shockRing.scale.set(sr, sr, 1);
      } else {
        seamMat.opacity = 0;
        shockRingMat.opacity = 0;
      }

      // The beacon travels to the selected milestone, then comes to rest.
      overlaysGroup.visible = allLanded;
      compassGroup.visible = allLanded;
      const selected = TERRAIN_WAYPOINTS.find((wp) => wp.id === activeIdRef.current);
      const targetProgress = selected?.t ?? 0.98;
      let settling = false;
      if (allLanded) {
        routeProgress += (targetProgress - routeProgress) * (1 - Math.exp(-3.8 * dt));
        if (Math.abs(targetProgress - routeProgress) < 0.0001) routeProgress = targetProgress;
        curve.getPointAt(routeProgress, beaconPoint);
        beaconGroup.position.set(beaconPoint.x, beaconPoint.y + 0.06, beaconPoint.z);
        beaconHalo.scale.setScalar(1.15);

        waypointMeshes.forEach((m) => {
          const isSelected = m.id === activeIdRef.current;
          const targetY = m.baseY + (isSelected ? 0.08 : 0);
          m.group.position.y += (targetY - m.group.position.y) * ease;
          const targetScale = isSelected ? 1.42 : 1;
          m.pinHead.scale.lerp(targetScaleVector.setScalar(targetScale), ease);
          if (Math.abs(m.pinHead.scale.x - targetScale) > 0.001) settling = true;
          m.pinHead.material.emissive.setHex(isSelected ? 0xff671b : 0x174c38);
          m.pinHead.material.emissiveIntensity = isSelected ? 0.65 : 0.2;
          m.pulseRing.material.opacity = isSelected ? 0.75 : 0.22;
          m.pulseRing.scale.setScalar(isSelected ? 1.35 : 1);
        });
      }

      // A single gentle flutter during assembly, with a still silhouette afterward.
      if (flagGeo && flagBasePos && elapsedDrop <= 2.2) {
        const fArr = flagGeo.attributes.position.array;
        const flutter = Math.max(0, 1 - elapsedDrop / 2.2);
        for (let i = 0; i < fArr.length; i += 3) {
          const xLocal = flagBasePos[i];
          fArr[i + 2] = flagBasePos[i + 2] + Math.sin(xLocal * 10 - elapsedDrop * 5.2) * 0.035 * (xLocal / 0.52) * flutter;
        }
        flagGeo.attributes.position.needsUpdate = true;
        flagGeo.computeVertexNormals();
      }

      renderer.render(scene, camera);
      if (!firstFrameSent) {
        firstFrameSent = true;
        onReadyRef.current?.();
      }
      const cameraMoving = Math.abs(o.targetAzimuth - o.azimuth) + Math.abs(o.targetPolar - o.polar) > 0.0001;
      if ((drop.active && elapsedDrop < 2.2) || (allLanded && Math.abs(targetProgress - routeProgress) > 0.0001) || settling || cameraMoving) {
        requestRender();
      }
    }

    const handleContextLoss = () => onFallbackRef.current?.();
    canvas.addEventListener('webglcontextlost', handleContextLoss);
    requestRender();

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLoss);
      cancelAnimationFrame(rafId);
      requestRenderRef.current = () => {};
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', cancelGesture);
      canvas.removeEventListener('lostpointercapture', cancelGesture);
      const resources = new Set();
      scene.traverse((object) => {
        if (object.geometry) resources.add(object.geometry);
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.filter(Boolean).forEach((material) => resources.add(material));
      });
      resources.forEach((resource) => resource.dispose());
      keyLight.shadow.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className="terrain-webgl" aria-hidden="true" />;
}
