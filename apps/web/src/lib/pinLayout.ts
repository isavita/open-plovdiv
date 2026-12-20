export type Pixel = { x: number; y: number };

export function clusterPins(coords: Pixel[], gap = 43): number[][] {
  const groups: number[][] = [];
  for (const [i, point] of coords.entries()) {
    const near = groups.find(([first]) =>
      Math.hypot(coords[first].x - point.x, coords[first].y - point.y) < gap
    );
    if (near) near.push(i);
    else groups.push([i]);
  }
  return groups;
}

type Viewport = { width: number; height: number };

// Keep markers clear of the zoom/recenter and layer buttons and attribution.
// This is a preference, not a hard boundary. A tight viewport or a dense
// cluster can still fan out beyond the edge without an unbounded search.
function withinMap(p: Pixel, { width, height }: Viewport) {
  return p.x >= 21 && p.y >= 21 && p.x <= width - 21 && p.y <= height - 40 &&
    (p.x >= 78 || p.y >= 175) && (p.x <= width - 78 || p.y >= 78);
}

// Fan out crowded stops in screen pixels without changing their coordinates.
// The map draws a leader to the original location of any displaced pin.
export function spreadPins(coords: Pixel[], gap = 36, viewport?: Viewport, origin?: Pixel): Pixel[] {
  const result: Pixel[] = [];
  for (const point of coords) {
    const visible = viewport && point.x >= 0 && point.x <= viewport.width && point.y >= 0 && point.y <= viewport.height;
    let placed = false;
    for (let ring = 0; !placed; ring++) {
      const steps = Math.max(1, 6 * ring);
      for (let step = 0; step < steps; step++) {
        const angle = (step / steps) * 2 * Math.PI;
        const candidate = {
          x: point.x + Math.cos(angle) * gap * ring,
          y: point.y + Math.sin(angle) * gap * ring
        };
        if (visible && ring < 3 && !withinMap(candidate, viewport)) continue;
        if (origin && Math.hypot(candidate.x - origin.x, candidate.y - origin.y) < gap / 2 + 12) continue;
        if (result.some(q => Math.hypot(candidate.x - q.x, candidate.y - q.y) < gap - 0.01)) continue;
        result.push(candidate);
        placed = true;
        break;
      }
    }
  }
  return result;
}
