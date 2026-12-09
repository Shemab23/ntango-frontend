import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import MobileMenu from "../components/MobileMenu";
import { navbarData } from "../data/navbar";

afterEach(cleanup);

const props = {
  links: navbarData.links,
  actions: navbarData.actions,
  menuLabel: navbarData.menuLabel,
};

describe("MobileMenu", () => {
  it("opens and closes with the toggle", () => {
    render(<MobileMenu {...props} />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Work" })).toBeInTheDocument();
    expect(
      screen.getByRole("dialog", { name: "Ntango Menu" }),
    ).toBeInTheDocument();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes on Escape and returns focus to the toggle", () => {
    render(<MobileMenu {...props} />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(toggle);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("locks body scroll while open and releases it on close", () => {
    render(<MobileMenu {...props} />);
    const toggle = screen.getByRole("button", { name: "Menu" });

    fireEvent.click(toggle);
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.click(toggle);
    expect(document.body.style.overflow).toBe("");
  });
});
