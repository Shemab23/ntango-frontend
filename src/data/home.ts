import portraitPending from "../assets/hero/portrait-pending.svg";
import workPending from "../assets/hero/work-pending.svg";
import { siteContextValue } from "./context";
import { routes } from "./routes";
import type { HomeData } from "./types";

export const homeData: HomeData = {
  hero: {
    headline: [
      { text: "I build software and websites for " },
      { text: "businesses in Rwanda", painted: true },
      { text: "." },
    ],
    subline:
      "The work of Bruno Shema - projects, notes, and the reasoning behind them.",
    actions: [
      { label: "Start a project", href: routes.start, kind: "primary" },
      {
        label: "WhatsApp",
        href: siteContextValue.whatsappUrl(),
        kind: "attention",
        external: true,
      },
    ],
    window: {
      label: "Switch image",
      front: {
        src: portraitPending,
        alt: "Placeholder for Bruno's portrait",
        tag: "Portrait",
      },
      back: {
        src: workPending,
        alt: "Placeholder for a project screenshot",
        tag: "Work",
      },
    },
  },
};
