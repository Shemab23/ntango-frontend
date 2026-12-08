import { describe, expect, it } from "vitest";
import { siteData } from "../data/site";

const backendUrl =
  import.meta.env.PUBLIC_ENV === "develop"
    ? import.meta.env.PUBLIC_BACKEND_URL
    : import.meta.env.PUBLIC_BACKEND_URL_LIVE;

describe("Site data & environment integration", () => {
  it("provides valid brand and footer structures for Astro pages", () => {
    expect(siteData.brandName).toBeTruthy();
    expect(siteData.footer.columns.length).toBeGreaterThan(0);

    for (const column of siteData.footer.columns) {
      expect(column.heading).toBeTruthy();
      for (const link of column.links) {
        expect(link.label).toBeTruthy();
        expect(link.href.startsWith("/")).toBe(true);
      }
    }
  });

  it("resolves a clean BACKEND_URL without trailing slashes", () => {
    expect(backendUrl).toMatch(/^https?:\/\//);
    expect(backendUrl.endsWith("/")).toBe(false);
  });
});
