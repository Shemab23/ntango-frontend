import { siteContextValue } from "./context";
import { routes } from "./routes";
import type { FooterData } from "./types";

export const footerData: FooterData = {
  columns: [
    {
      heading: "Pages",
      links: [
        { label: "Work", href: routes.work },
        { label: "Notes", href: routes.notes },
        { label: "About", href: routes.about },
        { label: "Start a project", href: routes.start },
      ],
    },
    {
      heading: "Contact",
      links: [
        {
          label: siteContextValue.contact.email,
          href: `mailto:${siteContextValue.contact.email}`,
        },
        { label: "WhatsApp", href: siteContextValue.whatsappUrl() },
      ],
    },
  ],
  legalLinks: [{ label: "Privacy", href: routes.privacy }],
  paymentNote: "Accepts Mobile Money & Bank Transfer",
  copyrightHolder: "Bruno Shema",
};
