import type { SiteContext } from "./types";

/**
 * The global context value: only what three or more components need.
 * React islands read it through `useSite()` (see src/context/SiteProvider.tsx);
 * .astro components import it directly - Astro has no cross-island context.
 */
export const siteContextValue: SiteContext = {
  brandName: "Ntango",
  tagline: "Ntango - Kubiva imuzi.",
  contact: {
    email: "info@ntango.dev",
    phoneDisplay: "+250 780 157 439",
    whatsappNumber: "250780157439",
    location: "Kigali, Rwanda",
  },
  whatsappUrl: (message = "Hello Ntango, I would like to discuss a project.") =>
    `https://wa.me/250780157439?text=${encodeURIComponent(message)}`,
};
