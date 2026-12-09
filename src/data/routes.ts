/** Every V1 path in one place. Links are validated against this list in tests. */

export const routes = {
  home: "/",
  work: "/work",
  notes: "/notes",
  about: "/about",
  start: "/start",
  privacy: "/privacy",
  thankYou: "/thank-you",
  notFound: "/404",
} as const;

export type RoutePath = (typeof routes)[keyof typeof routes];

export const routeList: RoutePath[] = Object.values(routes);

/** True when `href` is the current page or a parent section of it. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
