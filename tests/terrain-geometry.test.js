import test from 'node:test';
import assert from 'node:assert/strict';
import { Color } from 'three';
import { buildTerracedRelief } from '../src/components/terrainGeometry.js';

const config = {
  centerX: 1, centerZ: -1, size: 2, step: 0.125,
  lowColor: new Color('#4c8a6e'), highColor: new Color('#d9e5ad'),
};

for (const [name, heightAt] of [
  ['flat plateau', () => 0.31],
  ['sloping relief', (x, z) => 0.7 + 0.3 * Math.sin(x * 2) + 0.2 * Math.cos(z * 2)],
]) {
  test(`${name} has complete, upward-facing, level terraces`, () => {
    const geometry = buildTerracedRelief({ ...config, heightAt });
    try {
      const position = geometry.attributes.position;
      const normal = geometry.attributes.normal;
      let topArea = 0;
      for (let i = 0; i < position.count; i += 3) {
        for (let offset = 0; offset < 9; offset++) assert(Number.isFinite(position.array[i * 3 + offset]));
        assert(normal.getY(i) >= -0.001, 'surfaces must not face downward');
        if (normal.getY(i) < 0.99) continue;
        const level = (position.getY(i) - 0.02) / config.step;
        assert(Math.abs(level - Math.round(level)) < 0.00001, 'tops must follow the contour step');
        assert.equal(position.getY(i), position.getY(i + 1));
        assert.equal(position.getY(i), position.getY(i + 2));
        const ax = position.getX(i + 1) - position.getX(i);
        const az = position.getZ(i + 1) - position.getZ(i);
        const bx = position.getX(i + 2) - position.getX(i);
        const bz = position.getZ(i + 2) - position.getZ(i);
        topArea += Math.abs(ax * bz - az * bx) / 2;
      }
      assert(Math.abs(topArea - config.size ** 2) < 0.0001, 'terraces must cover the tile without gaps or overlap');
    } finally {
      geometry.dispose();
    }
  });
}
