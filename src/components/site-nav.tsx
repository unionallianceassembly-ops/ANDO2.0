import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { JOURNEY, journeyIndex } from "@/lib/journey";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const progress = ((journeyIndex(pathname) + 1) / JOURNEY.length) * 100;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border-gold bg-ink/85 backdrop-blur-md">
        <div className="flex h-[72px] items-center justify-between px-4 sm:px-8">
          <Link
            to="/"
            className="font-display text-sm font-semibold tracking-[0.2em] text-fg"
            onClick={() => setOpen(false)}
          >
            WHITE <span className="text-gold">DEVIL</span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Journey">
            {JOURNEY.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative px-2.5 py-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors duration-[var(--motion-fast)] hover:text-gold",
                  pathname === item.path && "text-gold",
                )}
              >
                {item.label}
                {pathname === item.path ? (
                  <span className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-gold" />
                ) : null}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center text-gold lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open ? (
          <nav
            className="flex flex-col gap-1 border-t border-border-gold bg-ink px-4 py-4 lg:hidden"
            aria-label="Mobile journey"
          >
            {JOURNEY.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 items-center justify-between px-2 text-sm uppercase tracking-[0.14em] text-muted",
                  pathname === item.path && "text-gold",
                )}
              >
                <span>{item.label}</span>
                <span className="font-display text-xs text-gold-dim">{item.index}</span>
              </Link>
            ))}
          </nav>
        ) : null}
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-0.5 bg-fg/5">
        <div
          className="h-full bg-gold transition-[width] duration-[var(--motion-medium)] ease-[var(--ease-smooth-out)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </>
  );
}
