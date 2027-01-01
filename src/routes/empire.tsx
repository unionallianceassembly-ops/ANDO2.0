import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/empire")({ component: Empire });

const STATS = [
  { n: "7", label: "Core pillars" },
  { n: "∞", label: "Scalability" },
  { n: "1", label: "Vision" },
  { n: "100%", label: "Ownership" },
];

const PILLARS = [
  {
    title: "Vision",
    body: "A single, non-negotiable direction that filters every decision and attracts the right people.",
    tags: ["Clear end-state", "Measurable milestones", "Public commitment"],
  },
  {
    title: "Business",
    body: "Systems that convert skill and trust into sustainable value without constant personal intervention.",
    tags: ["Productized expertise", "Recurring structures", "Documented processes"],
  },
  {
    title: "Leadership",
    body: "The capacity to raise the standard of everyone in the orbit of the vision.",
    tags: ["Model first", "Clear expectations", "Accountability culture"],
  },
  {
    title: "Innovation",
    body: "Continuous improvement of methods so the empire never relies on yesterday’s advantage.",
    tags: ["Experimentation budget", "Feedback loops", "Rapid iteration"],
  },
  {
    title: "Network",
    body: "Strategic relationships that multiply reach, knowledge, and opportunity.",
    tags: ["Value-first exchange", "Long-term alignment", "Selective access"],
  },
  {
    title: "People",
    body: "The only true asset that compounds. Hire, develop, and retain those who share the standard.",
    tags: ["Culture over skill alone", "Growth paths", "Shared ownership"],
  },
];

function Empire() {
  return (
    <main className="min-h-dvh bg-ink px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">06 — The Empire</p>
        <h1 className="mt-3 max-w-2xl font-display text-2xl leading-snug text-fg sm:text-3xl">
          An empire is not built by one person.
          <span className="mt-2 block text-gold">It is built by a vision that others believe in.</span>
        </h1>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border-gold bg-border-gold sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface px-4 py-6 text-center">
              <span className="font-display text-3xl text-gold tabular-nums">{s.n}</span>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.15em] text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <article key={p.title} className="border border-purple/30 bg-surface p-6">
              <h2 className="font-display text-sm tracking-[0.14em] text-gold">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-purple-glow/20 bg-purple/15 px-2 py-1 text-[0.7rem] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article className="mt-4 border border-purple/30 bg-surface p-6">
          <h2 className="font-display text-sm tracking-[0.14em] text-gold">Impact</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The measurable difference left in the lives, industries, and systems the empire touches. Impact is
            the final audit of whether the vision was real.
          </p>
          <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted">
            <p>
              <span className="font-semibold text-gold">Depth</span> over reach
            </p>
            <p>
              <span className="font-semibold text-gold">Duration</span> over virality
            </p>
            <p>
              <span className="font-semibold text-gold">Transfer</span> over dependency
            </p>
          </div>
        </article>

        <section className="mt-14 text-center">
          <h2 className="font-display text-sm tracking-[0.12em] text-fg">Architecture of influence</h2>
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="border border-gold bg-purple-deep/40 px-8 py-3 font-display text-sm tracking-[0.14em] text-gold">
              Vision
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {["Strategy", "Culture", "Systems"].map((n) => (
                <div key={n} className="border border-border-gold bg-surface px-5 py-2 text-xs uppercase tracking-widest">
                  {n}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {["Execution", "People", "Network", "Product"].map((n) => (
                <div
                  key={n}
                  className="border border-purple-glow/30 bg-surface px-4 py-2 text-[0.7rem] uppercase tracking-widest text-muted"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-14 text-center">
          <Button asChild>
            <Link to="/legacy">
              See the legacy
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
