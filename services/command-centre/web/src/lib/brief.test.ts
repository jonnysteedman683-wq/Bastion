import { describe, expect, it } from "vitest";
import { briefAgeLabel, briefIsStale } from "./brief";

const now = new Date("2026-11-29T10:00:00Z");

describe("brief labels", () => {
  it("describes a fresh brief", () => {
    expect(briefAgeLabel("2026-11-29T09:30:00Z", now)).toBe("30 min ago");
    expect(briefIsStale("2026-11-29T09:30:00Z", now)).toBe(false);
  });

  it("describes an old brief", () => {
    expect(briefAgeLabel("2026-11-27T09:00:00Z", now)).toBe("2 d ago");
    expect(briefIsStale("2026-11-27T09:00:00Z", now)).toBe(true);
  });

  it("handles a missing or broken date", () => {
    expect(briefAgeLabel(null, now)).toBe("No date recorded");
    expect(briefAgeLabel("nonsense", now)).toBe("Unknown date");
    expect(briefIsStale(null, now)).toBe(false);
  });
});
