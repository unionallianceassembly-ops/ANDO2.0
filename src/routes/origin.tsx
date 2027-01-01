import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/origin")({ component: Origin });

const CHAPTERS = [
  {
    id: 1,
    title: "The Beginning",
    lead: "Every legend starts in the ordinary. Before the horns, before the throne, there was only a mind that refused to accept the ceiling placed above it.",
    cols: [
      "In a world that rewarded noise, he chose observation. While others chased applause, he studied patterns — of power, of failure, of the quiet ones who built in silence. The beginning was not dramatic. It was a decision made in solitude: that potential without structure is merely potential wasted.",
      "The first tools were discipline and time. No mentors appeared. No sudden inheritance. Only the slow accumulation of hours spent mastering one skill after another until the gap between him and the average became undeniable.",
    ],
    quote: "The beginning is never glamorous. It is simply the moment you stop negotiating with mediocrity.",
  },
  {
    id: 2,
    title: "The Silence",
    lead: "There is a period in every ascent where the world goes quiet. No validation. No audience. Only work that no one sees.",
    cols: [
      "He learned to treat silence as a resource. The absence of feedback forced internal standards higher than any external critic could demand. Doubt visited often. He did not exile it — he used it as a measuring stick.",
      "In the silence he forged the first version of the mind that would later be called White Devil: focused, patient, and allergic to excuses. The silence was not emptiness. It was the forge.",
    ],
    quote: "Silence is where character is either built or broken. There is no neutral ground.",
  },
  {
    id: 3,
    title: "The Struggle",
    lead: "Progress is not linear. The struggle arrives precisely when the early gains make you believe the hard part is over.",
    cols: [
      "Failures stacked. Projects collapsed. Relationships strained under the weight of ambition. The body tired. The mind questioned the entire path. This was the chapter most abandon.",
      "He did not. He catalogued every defeat, extracted the lesson, and returned to the work with fewer illusions. Struggle became data. Pain became curriculum. The horns, if they exist, were earned here.",
    ],
    quote: "The struggle is not the obstacle to the path. The struggle is the path.",
  },
  {
    id: 4,
    title: "The Decision",
    lead: "At a certain threshold, talent and effort are no longer enough. A deeper decision must be made about identity.",
    cols: [
      "He chose the name before the world did. White Devil was not a brand exercise. It was a commitment: to operate at a standard that felt almost inhuman, to accept isolation as the price of clarity, and to build something that would outlast personal recognition.",
      "The decision was irreversible. From that point forward, every action either served the vision or was discarded. Half-measures became impossible.",
    ],
    quote: "Identity is not discovered. It is decided — and then defended daily.",
  },
  {
    id: 5,
    title: "The Rise",
    lead: "When the internal architecture is complete, external results follow with surprising speed. The rise looks sudden only to those who never saw the years of preparation.",
    cols: [
      "Systems replaced willpower. Teams formed around the vision. Influence expanded without the need for performance. The throne was not seized — it was constructed, piece by patient piece.",
      "Yet the rise is never the end. It is simply the moment the world finally notices what has been true for a long time: that a mind forged in silence and struggle becomes a force that cannot be ignored.",
    ],
    quote: "The rise is the quiet proof that the beginning, the silence, the struggle, and the decision were never wasted.",
  },
];

function Origin() {
  const [current, setCurrent] = useState(1);
  const chapter = CHAPTERS[current - 1]!;

  return (
    <main className="min-h-dvh bg-ink-soft pt-[72px]">
      <div className="grid lg:grid-cols-[260px_1fr]">
        <aside className="border-b border-border-gold bg-ink px-5 py-8 lg:sticky lg:top-[72px] lg:h-[calc(100dvh-72px)] lg:border-b-0 lg:border-r lg:px-6">
          <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">03 — The Origin</p>
          <h1 className="mt-2 font-display text-2xl text-fg">The Story</h1>
          <nav className="mt-6 flex flex-wrap gap-2 lg:flex-col" aria-label="Chapters">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setCurrent(ch.id)}
                className={cn(
                  "flex min-h-11 items-center gap-3 border-l-2 border-transparent px-3 py-2 text-left text-sm tracking-wide text-muted transition-colors duration-[var(--motion-fast)] hover:text-fg",
                  current === ch.id && "border-gold bg-gold/10 text-gold",
                )}
              >
                <span className="font-display text-xs text-gold-dim">0{ch.id}</span>
                {ch.title}
              </button>
            ))}
          </nav>
          <div className="mt-8 hidden justify-between lg:flex">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                aria-label={`Chapter ${ch.id}`}
                onClick={() => setCurrent(ch.id)}
                className={cn(
                  "size-2.5 rounded-full border border-gold-dim bg-ink",
                  current === ch.id && "border-gold bg-gold",
                )}
              />
            ))}
          </div>
        </aside>

        <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-10">
          <span className="font-display text-5xl leading-none text-gold/20">0{chapter.id}</span>
          <h2 className="mt-2 font-display text-3xl text-fg">{chapter.title}</h2>
          <p className="mt-6 border-l-[3px] border-gold pl-4 font-serif text-lg italic text-fg">{chapter.lead}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {chapter.cols.map((col) => (
              <p key={col.slice(0, 24)} className="text-sm leading-8 text-muted">
                {col}
              </p>
            ))}
          </div>
          <blockquote className="mt-10 border-y border-border-gold py-8 text-center font-display text-lg leading-snug text-gold">
            “{chapter.quote}”
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrent(Math.max(1, current - 1))}
              disabled={current === 1}
            >
              <ArrowLeft className="size-4" />
              Previous
            </Button>
            <Button asChild>
              <Link to="/philosophy">
                Continue reading
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrent(Math.min(5, current + 1))}
              disabled={current === 5}
            >
              Next
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </article>
      </div>
    </main>
  );
}
