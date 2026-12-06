import { BufferGeometry, Float32BufferAttribute } from 'three';

// Clip each sampled triangle to height bands. Interpolated contours give the
// relief clean, level terraces instead of jagged, quantized grid vertices.
export function buildTerracedRelief({ centerX, centerZ, size, step, lowColor, highColor, heightAt }) {
  const resolution = 42;
  const positions = [];
  const colors = [];
  const minX = centerX - size / 2;
  const maxX = centerX + size / 2;
  const minZ = centerZ - size / 2;
  const maxZ = centerZ + size / 2;
  const epsilon = 1e-7;

  function clip(polygon, height, above) {
    const result = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % polygon.length];
      const insideA = above ? a.h >= height : a.h <= height;
      const insideB = above ? b.h >= height : b.h <= height;
      if (insideA) result.push(a);
      if (insideA !== insideB) {
        const t = (height - a.h) / (b.h - a.h);
        result.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, h: height });
      }
    }
    return result;
  }

  function triangle(a, b, c, color) {
    positions.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) colors.push(color.r, color.g, color.b);
  }

  function terrace(source) {
    const minLevel = Math.floor(Math.min(...source.map(p => p.h)) / step);
    const maxLevel = Math.floor(Math.max(...source.map(p => p.h)) / step);
    for (let level = minLevel; level <= maxLevel; level++) {
      const lower = level * step;
      const polygon = clip(clip(source, lower, true), lower + step, false);
      if (polygon.length < 3) continue;
      const y = lower + 0.02;
      const color = lowColor.clone().lerp(highColor, Math.min(1, Math.max(0, (y - 0.12) / 1.7)));
      const top = polygon.map(p => [p.x, y, p.z]);
      for (let i = 1; i < top.length - 1; i++) triangle(top[0], top[i], top[i + 1], color);
      for (let i = 0; i < polygon.length; i++) {
        const a = polygon[i];
        const b = polygon[(i + 1) % polygon.length];
        const isContour = Math.abs(a.h - lower) < epsilon && Math.abs(b.h - lower) < epsilon;
        const isEdge = [minX, maxX].some(x => Math.abs(a.x - x) < epsilon && Math.abs(b.x - x) < epsilon)
          || [minZ, maxZ].some(z => Math.abs(a.z - z) < epsilon && Math.abs(b.z - z) < epsilon);
        if (!isContour && !isEdge) continue;
        const bottom = isEdge ? 0.02 : y - step;
        const aTop = [a.x, y, a.z];
        const bTop = [b.x, y, b.z];
        triangle(aTop, [a.x, bottom, a.z], bTop, color);
        triangle(bTop, [a.x, bottom, a.z], [b.x, bottom, b.z], color);
      }
    }
  }

  const samples = Array.from({ length: resolution + 1 }, (_, row) =>
    Array.from({ length: resolution + 1 }, (_, col) => {
      const x = minX + col * size / resolution;
      const z = minZ + row * size / resolution;
      return { x, z, h: heightAt(x, z) };
    }),
  );
  for (let row = 0; row < resolution; row++) {
    for (let col = 0; col < resolution; col++) {
      const a = samples[row][col];
      const b = samples[row][col + 1];
      const c = samples[row + 1][col];
      const d = samples[row + 1][col + 1];
      terrace([a, c, b]);
      terrace([b, c, d]);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
