import { describe, expect, it } from "vitest";
import { footerData } from "../data/footer";
import { routeList } from "../data/routes";

describe("footer data", () => {
  it("internal links point at registered routes, external ones at known schemes", () => {
    const links = [
      ...footerData.legalLinks,
      ...footerData.columns.flatMap((column) => column.links),
    ];
    for (const link of links) {
      if (link.href.startsWith("/")) {
        expect(routeList).toContain(link.href);
      } else {
        expect(link.href).toMatch(/^(mailto:|https:\/\/wa\.me\/)/);
      }
    }
  });

  it("has headed columns with links and the payment note", () => {
    expect(footerData.columns.length).toBeGreaterThan(0);
    for (const column of footerData.columns) {
      expect(column.heading.length).toBeGreaterThan(0);
      expect(column.links.length).toBeGreaterThan(0);
    }
    expect(footerData.paymentNote).toContain("Mobile Money");
  });
});
