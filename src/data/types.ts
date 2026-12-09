/** Shared shapes for the shell. One interface per concept, exported. */

export interface NavLink {
  label: string;
  href: string;
}

export interface NavAction extends NavLink {
  kind: "primary" | "attention";
  external?: boolean;
}

export interface NavbarData {
  links: NavLink[];
  actions: NavAction[];
  menuLabel: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface ContactInfo {
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  location: string;
}

export interface FooterData {
  columns: FooterColumn[];
  legalLinks: NavLink[];
  paymentNote: string;
  copyrightHolder: string;
}

export interface SiteContext {
  brandName: string;
  tagline: string;
  contact: ContactInfo;
  whatsappUrl: (message?: string) => string;
}

export interface LayoutProps {
  title: string;
  description?: string;
}
