export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface SiteData {
  brandName: string;
  tagline: string;
  footer: {
    columns: FooterColumn[];
    copyrightHolder: string;
    legalLinks: FooterLink[];
  };
}

export const siteData: SiteData = {
  brandName: "MY BRAND",
  tagline: "Building next-generation digital products.",
  footer: {
    columns: [
      {
        heading: "Products",
        links: [
          { label: "Product Alpha", href: "/products/alpha" },
          { label: "Product Beta", href: "/products/beta" },
          { label: "Roadmap", href: "/roadmap" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    copyrightHolder: "My Brand Inc.",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
};
