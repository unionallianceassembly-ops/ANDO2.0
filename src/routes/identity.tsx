import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/identity")({ component: Identity });

const CARDS = [
  {
    title: "Who is White Devil?",
    body: "A figure of disciplined power — white hair, purple eyes, golden armor. Not chaos, but controlled force. A symbol of ambition that refuses to break.",
  },
  {
    title: "Personality",
    body: "Calculated. Unyielding. Quiet intensity. He speaks little, acts with precision. Presence alone commands the room.",
  },
  {
    title: "Strengths",
    body: "Strategic vision, iron discipline, the ability to turn pressure into fuel, and an unshakable sense of purpose.",
  },
  {
    title: "Weaknesses",
    body: "Isolation. The weight of perfection. Trust is rare. The same fire that builds can burn the self.",
  },
  {
    title: "Values",
    body: "Discipline over talent. Legacy over applause. Clarity over noise. Results over promises.",
  },
  {
    title: "Vision",
    body: "To build something that outlives the self — an empire of ideas, systems, and people who refuse mediocrity.",
  },
];

function Identity() {
  return (
    <main className="min-h-dvh bg-ink-soft pt-[72px]">
      <div className="grid min-h-[calc(100dvh-72px)] lg:grid-cols-[42%_58%]">
        <aside className="relative min-h-[42vh] overflow-hidden border-b border-border-gold bg-ink lg:min-h-0 lg:border-b-0 lg:border-r">
          <img
            src="/art/standing.png"
            alt="White Devil standing before a gothic citadel"
            className="character-portrait"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, transparent 70%, color-mix(in oklab, var(--color-ink-soft) 45%, transparent)), linear-gradient(to top, color-mix(in oklab, var(--color-ink) 35%, transparent), transparent 30%)",
            }}
          />
          <p className="absolute bottom-8 left-5 hidden font-display text-xs tracking-[0.5em] text-gold [writing-mode:vertical-rl] rotate-180 lg:block">
            WHITE DEVIL
          </p>
        </aside>

        <section className="px-5 py-10 sm:px-10 lg:overflow-y-auto lg:py-12">
          <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">02 — The Identity</p>
          <h1 className="mt-3 max-w-lg font-display text-xl font-semibold leading-snug text-fg sm:text-2xl">
            White Devil is not a monster.
            <span className="mt-2 block text-gold">He is a mind forged by experience.</span>
          </h1>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CARDS.map((card) => (
              <article
                key={card.title}
                className="border border-border-gold border-l-[3px] border-l-gold bg-surface p-5 transition-shadow duration-[var(--motion-fast)] hover:shadow-[0_0_24px_color-mix(in_oklab,var(--color-purple)_18%,transparent)]"
              >
                <h2 className="font-display text-sm tracking-wide text-gold">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Button asChild>
              <Link to="/origin">
                Continue to origin
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
