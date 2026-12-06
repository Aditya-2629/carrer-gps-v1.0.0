'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Icon from './Icons';
import { TERRAIN_WAYPOINTS } from './terrainWaypoints';
import { useMascot } from '../context/MascotContext';

const HeroTerrain3D = dynamic(() => import('./HeroTerrain3D'), { ssr: false });

const QUADRANT_CLIP_PATHS = [
  { id: 'nw', clip: 'inset(0 50% 50% 0)', delay: 0.05, x: -18, y: -90 },
  { id: 'ne', clip: 'inset(0 0 50% 50%)', delay: 0.18, x: 18, y: -110 },
  { id: 'sw', clip: 'inset(50% 50% 0 0)', delay: 0.3, x: -16, y: -80 },
  { id: 'se', clip: 'inset(50% 0 0 50%)', delay: 0.42, x: 16, y: -96 },
];

const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(callback) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
const readReducedMotion = () => window.matchMedia(motionQuery).matches;
const serverReducedMotion = () => false;

export default function TerrainFigure() {
  const reduceMotion = useSyncExternalStore(subscribeMotion, readReducedMotion, serverReducedMotion);
  const [failed, setFailed] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [activeWaypoint, setActiveWaypoint] = useState('plan');
  const [resetSignal, setResetSignal] = useState(0);
  const [dropSignal, setDropSignal] = useState(0);
  const mascot = useMascot();
  const introRevealed = mascot ? mascot.introRevealed : true;

  const currentWaypoint =
    TERRAIN_WAYPOINTS.find((w) => w.id === activeWaypoint) || TERRAIN_WAYPOINTS[3];

  const handleSelectWaypoint = useCallback(
    (id) => {
      setActiveWaypoint(id);
      const wp = TERRAIN_WAYPOINTS.find((w) => w.id === id);
      if (wp && mascot) {
        mascot.explain({
          source: 'terrain',
          label: wp.label,
          text: wp.tip,
          pose: id === 'plan' ? 'growth' : 'compass',
        });
      }
    },
    [mascot],
  );

  return (
    <figure className="terrain">
      <div className="map-grid" aria-hidden="true" />
      <div className="map-top">
        <span>
          <Icon name="layers" size={15} />
          CAREER TERRAIN
        </span>
        <div className="map-top-actions">
          <button
            type="button"
            className="terrain-reset-btn"
            onClick={() => {
              setDropSignal((n) => n + 1);
              setResetSignal((n) => n + 1);
            }}
            aria-label="Replay terrain assembly"
          >
            Replay route
          </button>
          <span className="north" aria-hidden="true">
            N <i />
          </span>
        </div>
      </div>

      <div className="terrain-art">
        {/* 4-Quadrant Sky-Drop Poster / Fallback (visible immediately on SSR or non-WebGL) */}
        <div className={`terrain-poster ${webglReady && !reduceMotion && !webglFallback ? 'hidden-under-3d' : ''}`}>
          {failed ? (
            <div className="map-fallback">
              <Icon name="route" size={90} />
              <span>Profile · Job match · Action plan</span>
            </div>
          ) : (
            <div className="quadrant-fallback-stack" key={`quad-${dropSignal}`}>
              {QUADRANT_CLIP_PATHS.map((q) => (
                <motion.picture
                  key={q.id}
                  style={{ clipPath: q.clip }}
                  initial={!reduceMotion && introRevealed ? { opacity: 0, x: q.x, y: q.y, scale: 0.94 } : false}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : q.delay, ease: [0.16, 1, 0.3, 1] }}
                >
                  <source media="(max-width: 600px)" srcSet="/assets/terrain/route-small.webp" />
                  <img
                    width="1100"
                    height="780"
                    fetchPriority="high"
                    alt={
                      q.id === 'nw'
                        ? 'Raised topographic map with a winding orange trail from a starting marker to a summit flag.'
                        : ''
                    }
                    src="/assets/terrain/route.webp"
                    onError={() => setFailed(true)}
                  />
                </motion.picture>
              ))}
            </div>
          )}
        </div>

        {/* Real-time Three.js 4-Block Sky-Drop 3D Terrain */}
        {!reduceMotion && !webglFallback && (
          <HeroTerrain3D
            activeWaypoint={activeWaypoint}
            onSelectWaypoint={handleSelectWaypoint}
            onReady={() => setWebglReady(true)}
            onFallback={() => setWebglFallback(true)}
            resetSignal={resetSignal}
            dropSignal={dropSignal}
            introRevealed={introRevealed}
          />
        )}

        <div className="map-callout" aria-live="polite">
          <span className="map-step">0{TERRAIN_WAYPOINTS.indexOf(currentWaypoint) + 1}</span>
          {currentWaypoint.title}
        </div>
      </div>

      <div className="terrain-waypoints" role="group" aria-label="Career route milestones">
        {TERRAIN_WAYPOINTS.map((wp) => (
          <button
            key={wp.id}
            type="button"
            className="waypoint-pill"
            aria-pressed={activeWaypoint === wp.id}
            onClick={() => handleSelectWaypoint(wp.id)}
          >
            <span className="waypoint-marker" aria-hidden="true" />
            {wp.label}
          </button>
        ))}
      </div>

      <figcaption>
        <span className="map-legend">
          <i />
          Your career path
        </span>
        <span className="view-label">{webglReady && !reduceMotion && !webglFallback ? 'DRAG TO EXPLORE' : 'SELECT A STOP'}</span>
      </figcaption>
      <b className="cross c1" aria-hidden="true">
        +
      </b>
      <b className="cross c2" aria-hidden="true">
        +
      </b>
      <b className="cross c3" aria-hidden="true">
        +
      </b>
      <b className="cross c4" aria-hidden="true">
        +
      </b>
    </figure>
  );
}
