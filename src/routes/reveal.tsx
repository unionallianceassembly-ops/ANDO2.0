import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reveal")({ component: Reveal });

function Reveal() {
  return (
    <main className="flex min-h-dvh flex-col bg-ink">
      <div className="flex flex-1 items-center justify-center px-6 pb-16 pt-32 text-center">
        <div className="max-w-xl">
          <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">08 — The Reveal</p>
          <p className="mt-10 font-display text-4xl tracking-[0.2em] text-fg sm:text-5xl">WHITE DEVIL</p>
          <p className="mt-6 font-display text-5xl tracking-[0.25em] text-gold sm:text-6xl">HARSH</p>
          <div className="mx-auto my-10 h-px w-16 bg-gold/50" />
          <p className="font-display text-base tracking-[0.12em] leading-relaxed text-muted sm:text-lg">
            The character was the mask.
            <br />
            The vision was real.
          </p>
          <p className="mt-10 text-sm uppercase tracking-[0.18em] text-gold">Now build your own empire.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/">Begin your journey</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Read the story again</Link>
            </Button>
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border-gold px-6 py-8 text-xs tracking-wide text-muted sm:px-10">
        <p className="font-display tracking-[0.2em] text-fg">WHITE DEVIL</p>
        <nav className="flex flex-wrap gap-5">
          <a href="mailto:hello@whitedevil.studio" className="hover:text-gold">
            Contact
          </a>
          <span>Privacy</span>
          <span>Terms</span>
        </nav>
        <p className="text-[0.7rem] opacity-60">© 2025–2026 White Devil. All rights reserved.</p>
      </footer>
    </main>
  );
}
