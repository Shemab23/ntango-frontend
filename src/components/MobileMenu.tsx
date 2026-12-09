import { useEffect, useRef, useState } from "react";
import { SiteProvider, useSite } from "../context/SiteProvider";
import type { NavAction, NavLink } from "../data/types";

interface MobileMenuProps {
  links: NavLink[];
  actions: NavAction[];
  menuLabel: string;
}

function MobileMenuPanel({ links, actions, menuLabel }: MobileMenuProps) {
  const { brandName } = useSite();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !container) return;
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>("a, button"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div ref={containerRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="border border-enamel-ink px-3 py-2 font-body text-xs font-bold uppercase tracking-[0.08em] text-enamel-ink"
      >
        {open ? "Close" : menuLabel}
      </button>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${brandName} ${menuLabel}`}
          className="absolute inset-x-0 top-full z-50 border-y border-enamel-ink bg-fresh-coat px-6 pb-8 pt-6"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-enamel-ink/15 font-display text-2xl font-semibold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            {actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className={
                  action.kind === "primary"
                    ? "bg-enamel-green px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-plaster"
                    : "bg-painted-red px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-white"
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Island root: provides the global context, the panel consumes it with useSite(). */
export default function MobileMenu(props: MobileMenuProps) {
  return (
    <SiteProvider>
      <MobileMenuPanel {...props} />
    </SiteProvider>
  );
}
