import { describe, expect, it } from "vitest";
import { clusterPins, spreadPins } from "./pinLayout";

describe("crowded maps", () => {
  it("keeps the starting point visible even at a restaurant's own coordinates", () => {
    const here = { x: 128, y: 142 };
    const markers = spreadPins([here, { x: 130, y: 141 }], 40, { width: 290, height: 310 }, here);
    for (const point of markers) {
      expect(Math.hypot(point.x - here.x, point.y - here.y)).toBeGreaterThanOrEqual(32);
    }
    expect(here).toEqual({ x: 128, y: 142 });
  });

  it("counts every record exactly once even across a grid boundary", () => {
    const pins = [{x: 49, y: 50}, {x: 51, y: 50}, {x: 200, y: 201}, {x: 49, y: 50}];
    expect(clusterPins(pins)).toEqual([[0, 1, 3], [2]]);
  });

  it("keeps every overlapping marker clickable without changing actual locations", () => {
    const pins = Array.from({ length: 16 }, () => ({ x: 42, y: 42 }));
    const layout = spreadPins(pins);
    for (const [i, p] of layout.entries()) {
      expect(pins[i]).toEqual({ x: 42, y: 42 });
      for (const q of layout.slice(i + 1)) expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(35);
    }
    expect(spreadPins(layout)).toEqual(layout);
  });

  it("reserves room for map controls without dropping a stop at the edge", () => {
    const pins = [{ x: 50, y: 110 }, { x: 248, y: 55 }, { x: 249, y: 55 }, { x: 250, y: 55 }];
    const layout = spreadPins(pins, 38, { width: 284, height: 290 });
    expect(layout).toHaveLength(pins.length);
    for (const pin of layout) {
      expect(pin.x >= 78 || pin.y >= 175).toBe(true);
      expect(pin.x <= 206 || pin.y >= 78).toBe(true);
      expect(pin.x).toBeLessThanOrEqual(263);
    }
  });
});
