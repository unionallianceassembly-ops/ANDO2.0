import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({ component: Entrance });

function Entrance() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 85% 40%, color-mix(in oklab, var(--color-purple-deep) 22%, transparent), transparent 60%)",
        }}
      />
      <div className="relative grid min-h-dvh grid-cols-1 items-center px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-16">
        <div className="max-w-xl">
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.25em] text-gold">01 — The Entrance</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-wide text-fg sm:text-6xl lg:text-7xl">
            Every empire
            <br />
            begins with
            <br />
            <em className="not-italic text-gold">a mind.</em>
          </h1>
          <p className="mt-8 max-w-md text-base font-light text-muted">
            Enter the world of White Devil — a story of identity, discipline, ambition, and legacy.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/identity">
                Enter the story
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/identity">Discover White Devil</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 hidden flex-col items-end justify-center lg:flex">
          <div className="h-44 w-px bg-linear-to-b from-transparent via-gold to-transparent opacity-50" />
          <div className="mt-8 flex flex-col items-center gap-3 opacity-70">
            <span className="size-1.5 rounded-full bg-gold" />
            <span className="font-display text-[0.65rem] tracking-[0.4em] text-gold-dim">WHITE DEVIL</span>
          </div>
        </div>

        <p className="absolute bottom-8 left-6 flex items-center gap-3 text-[0.65rem] tracking-[0.2em] text-muted/70 sm:left-10">
          <span>Premium digital experience</span>
          <span className="text-gold-dim">·</span>
          <span>Est. 2025</span>
        </p>
      </div>
    </main>
  );
}
