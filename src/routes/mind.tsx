import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mind")({ component: Mind });

const NODES = [
  {
    key: "leadership",
    label: "Leadership",
    area: "lead",
    body: "Extension of self-mastery into the social field. Leadership is not charisma; it is the creation of conditions where others raise their standard.",
  },
  {
    key: "discipline",
    label: "Discipline",
    area: "disc",
    body: "The primary regulator. Without it, ambition becomes chaos and knowledge remains theoretical. Discipline converts potential into trajectory.",
  },
  {
    key: "fear",
    label: "Fear",
    area: "fear",
    body: "Acknowledged, never denied. Fear is treated as a signal of importance, not a stop command. It is mapped, then moved through.",
  },
  {
    key: "knowledge",
    label: "Knowledge",
    area: "know",
    body: "Continuously acquired and tested. Knowledge that is not applied is treated as incomplete. Theory must survive contact with reality.",
  },
  {
    key: "ambition",
    label: "Ambition",
    area: "ambi",
    body: "The fuel. Directed, not free-floating. Ambition without structure burns the container. With structure, it becomes propulsion.",
  },
  {
    key: "responsibility",
    label: "Responsibility",
    area: "resp",
    body: "The non-negotiable load. Ownership of outcomes, including the ones that hurt. Blame is refused as a tool of the weak mind.",
  },
  {
    key: "strategy",
    label: "Strategy",
    area: "stra",
    body: "The filter that decides where energy is spent. Strategy is the difference between motion and progress.",
  },
  {
    key: "failure",
    label: "Failure",
    area: "fail",
    body: "Curriculum, not verdict. Every failure is logged, dissected, and converted into updated strategy. Shame is discarded; data is retained.",
  },
  {
    key: "power",
    label: "Power",
    area: "powr",
    body: "Understood as responsibility multiplied by capability. Power is never the goal — it is the byproduct of competence applied at scale.",
  },
];

const CORE = {
  key: "core",
  label: "White Devil",
  body: "The central operating system. All other elements feed into and are governed by this identity. Not a personality trait — a chosen architecture.",
};

function Mind() {
  const [active, setActive] = useState<string | null>(null);
  const selected = active === "core" ? CORE : NODES.find((n) => n.key === active);

  return (
    <main className="min-h-dvh bg-ink px-4 pb-24 pt-28">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">05 — The Mind</p>
        <h1 className="mt-2 font-display text-3xl text-fg">Psychological architecture</h1>
        <p className="mt-2 text-sm text-muted">Select any node to inspect the internal system.</p>
      </header>

      <div className="mx-auto mt-8 flex max-w-lg flex-col items-center gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => setActive("core")}
          className={cn(
            "flex size-24 flex-col items-center justify-center rounded-full border-2 border-gold bg-purple-deep/60 text-center font-display text-xs leading-tight tracking-[0.12em] text-gold",
            active === "core" && "shadow-[0_0_40px_color-mix(in_oklab,var(--color-gold)_35%,transparent)]",
          )}
        >
          WHITE
          <br />
          DEVIL
        </button>
        <div className="flex flex-wrap justify-center gap-2">
          {NODES.map((n) => (
            <button
              key={n.key}
              type="button"
              onClick={() => setActive(n.key)}
              className={cn(
                "rounded-full border border-purple-glow/40 bg-surface px-3 py-2 text-[0.65rem] font-medium uppercase tracking-wide text-muted",
                active === n.key && "border-gold text-gold",
              )}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="mx-auto mt-10 hidden max-w-3xl gap-3 sm:grid sm:gap-4"
        style={{
          gridTemplateAreas: `
            ". lead disc fear ."
            "know . core . ambi"
            "resp . core . fail"
            ". stra powr . ."
          `,
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) auto minmax(0,1fr) minmax(0,1fr)",
        }}
      >
        <button
          type="button"
          onClick={() => setActive("core")}
          className={cn(
            "flex size-24 flex-col items-center justify-center justify-self-center rounded-full border-2 border-gold bg-purple-deep/60 text-center font-display text-[0.65rem] leading-tight tracking-[0.12em] text-gold sm:size-28 sm:text-xs",
            active === "core" && "shadow-[0_0_40px_color-mix(in_oklab,var(--color-gold)_35%,transparent)]",
          )}
          style={{ gridArea: "core" }}
        >
          WHITE
          <br />
          DEVIL
        </button>

        {NODES.map((n) => (
          <button
            key={n.key}
            type="button"
            onClick={() => setActive(n.key)}
            className={cn(
              "justify-self-center self-center rounded-full border border-purple-glow/40 bg-surface px-3 py-2 text-[0.65rem] font-medium uppercase tracking-wide text-muted transition-colors duration-[var(--motion-fast)] hover:border-gold hover:text-gold sm:px-4 sm:text-xs",
              active === n.key && "border-gold text-gold",
            )}
            style={{ gridArea: n.area }}
          >
            {n.label}
          </button>
        ))}
      </div>

      {selected ? (
        <aside className="mx-auto mt-10 max-w-lg border border-border-gold bg-ink-soft p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h2 className="font-display text-lg tracking-wide text-gold">{selected.label}</h2>
            <button
              type="button"
              aria-label="Close"
              className="flex size-11 shrink-0 items-center justify-center text-muted hover:text-gold"
              onClick={() => setActive(null)}
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="text-sm leading-relaxed text-muted">{selected.body}</p>
        </aside>
      ) : null}

      <div className="mt-12 text-center">
        <Button asChild>
          <Link to="/empire">
            View the empire
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
