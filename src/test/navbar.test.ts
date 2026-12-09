import { describe, expect, it } from "vitest";
import { navbarData } from "../data/navbar";
import { isActivePath, routeList } from "../data/routes";

describe("navbar data", () => {
  it("every internal link points at a registered route", () => {
    for (const link of [...navbarData.links, ...navbarData.actions]) {
      if (link.href.startsWith("/")) {
        expect(routeList).toContain(link.href);
      } else {
        expect(link.href).toMatch(/^https:\/\/wa\.me\/\d+/);
      }
    }
  });

  it("has a label for every item and a menu label", () => {
    for (const link of [...navbarData.links, ...navbarData.actions]) {
      expect(link.label.length).toBeGreaterThan(0);
    }
    expect(navbarData.menuLabel.length).toBeGreaterThan(0);
  });
});

describe("isActivePath", () => {
  it("matches the exact path", () => {
    expect(isActivePath("/work", "/work")).toBe(true);
  });

  it("matches nested paths under a section", () => {
    expect(isActivePath("/work/ai-skill-lab", "/work")).toBe(true);
  });

  it("does not match a sibling that shares the prefix", () => {
    expect(isActivePath("/workshop", "/work")).toBe(false);
  });

  it("matches home only exactly", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/work", "/")).toBe(false);
  });
});
