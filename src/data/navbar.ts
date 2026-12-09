import { siteContextValue } from "./context";
import { routes } from "./routes";
import type { NavbarData } from "./types";

export const navbarData: NavbarData = {
  links: [
    { label: "Work", href: routes.work },
    { label: "Notes", href: routes.notes },
    { label: "About", href: routes.about },
  ],
  actions: [
    { label: "Start a project", href: routes.start, kind: "primary" },
    {
      label: "WhatsApp",
      href: siteContextValue.whatsappUrl(),
      kind: "attention",
      external: true,
    },
  ],
  menuLabel: "Menu",
};
