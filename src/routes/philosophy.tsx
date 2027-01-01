import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/philosophy")({ component: Philosophy });

const PRINCIPLES = [
  {
    n: "01",
    title: "Discipline",
    def: "The daily refusal to negotiate with the weaker self.",
    lesson: "Consistency compounds. Mood is irrelevant; systems are not.",
    action: "Define non-negotiables. Execute them before the day begins.",
  },
  {
    n: "02",
    title: "Vision",
    def: "Seeing the finished structure while still holding the first brick.",
    lesson: "Without a clear end-state, effort scatters into noise.",
    action: "Write the vision in one sentence. Revisit it weekly.",
  },
  {
    n: "03",
    title: "Courage",
    def: "Acting while the outcome remains uncertain.",
    lesson: "Fear is data, not a veto. The cost of inaction compounds faster.",
    action: "Take one irreversible step toward the vision this week.",
  },
  {
    n: "04",
    title: "Strategy",
    def: "Choosing where to apply force so that force multiplies.",
    lesson: "Busy is not the same as effective. Focus is a weapon.",
    action: "Audit every commitment. Keep only what moves the needle.",
  },
  {
    n: "05",
    title: "Patience",
    def: "The capacity to delay gratification without losing intensity.",
    lesson: "Real timelines are longer than the mind wants to accept.",
    action: "Measure progress in months and years, not days.",
  },
  {
    n: "06",
    title: "Leadership",
    def: "Creating conditions where others rise to their highest standard.",
    lesson: "You cannot lead what you have not first mastered in yourself.",
    action: "Model the behavior you demand. Speak less. Demonstrate more.",
  },
  {
    n: "07",
    title: "Legacy",
    def: "Building systems and people that continue after you are gone.",
    lesson: "Personal glory is temporary. Structures endure.",
    action: "Document. Teach. Transfer ownership of the vision.",
  },
];

function Philosophy() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <main
      className="min-h-dvh px-5 pb-20 pt-28 sm:px-8"
      style={{
        background: "linear-gradient(165deg, #0a0612 0%, #12081f 40%, #050508 100%)",
      }}
    >
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">04 — The Philosophy</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-wide text-fg sm:text-4xl">
          Control your mind.
          <br />
          Control your direction.
        </h1>
        <p className="mt-3 text-sm text-muted">Select a principle to reveal the lesson and the action.</p>
      </header>

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map((p) => {
          const isOpen = open === p.n;
          const wide = p.n === "07";
          return (
            <button
              key={p.n}
              type="button"
              onClick={() => setOpen(isOpen ? null : p.n)}
              className={cn(
                "flex min-h-52 w-full flex-col justify-between rounded-sm border p-5 text-left transition-[border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-smooth-out)]",
                isOpen
                  ? "border-gold bg-purple-deep/50"
                  : "border-purple-glow/25 bg-surface hover:border-purple-glow/50",
                wide && "sm:col-span-2 lg:col-span-3 lg:mx-auto lg:max-w-md",
              )}
              aria-pressed={isOpen}
            >
              <span className="font-display text-2xl text-purple-glow/70">{p.n}</span>
              <div>
                <h2 className="font-display text-lg tracking-[0.12em] text-gold">{p.title}</h2>
                {isOpen ? (
                  <div className="mt-3 space-y-3">
                    <div>
                      <h3 className="text-[0.7rem] uppercase tracking-[0.18em] text-gold">Lesson</h3>
                      <p className="mt-1 text-sm text-fg">{p.lesson}</p>
                    </div>
                    <div>
                      <h3 className="text-[0.7rem] uppercase tracking-[0.18em] text-gold">Action</h3>
                      <p className="mt-1 text-sm text-fg">{p.action}</p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-muted">{p.def}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <Button asChild>
          <Link to="/mind">
            Enter the mind
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
