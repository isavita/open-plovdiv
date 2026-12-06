import { describe, expect, it } from "vitest";
import { stopNumberQuery } from "./busStopSearch";

describe("stop number search", () => {
  it("reads the number in the forms the page displays and people type", () => {
    for (const query of ["156", " 156 ", "№156", "№ 156", "Спирка № 156", "спирка №156", "Stop no. 156", "No 156", "Nr. 156", "#156"]) {
      expect(stopNumberQuery(query), query).toBe("156");
    }
  });

  it("leaves names alone, including ones that start like a marker", () => {
    for (const query of ["Пиано", "piano", "Novo selo", "no", "№", "156 Пиано", "12345"]) {
      expect(stopNumberQuery(query), query).toBe("");
    }
  });
});
