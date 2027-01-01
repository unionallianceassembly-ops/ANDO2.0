import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/legacy")({ component: Legacy });

const PRINCIPLES = [
  { t: "Own the outcome", d: "even the ones that hurt." },
  { t: "Document the system", d: "so it survives the individual." },
  { t: "Raise the room", d: "never compete by lowering others." },
  { t: "Protect the vision", d: "from both enemies and well-meaning diluters." },
  { t: "Transfer ownership", d: "true legacy is what continues without you." },
];

function Legacy() {
  return (
    <main className="bg-ink pt-[72px]">
      <section className="mx-auto flex min-h-[70dvh] max-w-4xl flex-col justify-center px-6 py-16 sm:px-10">
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">07 — The Legacy</p>
        <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.15] tracking-wide text-fg sm:text-6xl lg:text-7xl">
          <span className="block">Build.</span>
          <span className="block">Learn.</span>
          <span className="block">Lead.</span>
          <span className="block">Create.</span>
          <span className="mt-2 block text-gold">Leave something behind.</span>
        </h1>
      </section>

      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-2xl text-gold">Lessons</h2>
          <div className="gold-hairline my-4 max-w-20" />
          <p className="font-serif text-lg leading-8 text-muted">
            The path is longer than the mind expects. Discipline is the only reliable companion. Isolation is
            often the price of clarity. Failure is tuition, not a verdict. People remember what you built more
            than what you said. The standard you hold when no one is watching becomes the culture of everything
            you touch.
          </p>
        </div>
      </section>

      <section className="bg-paper px-6 py-20 text-ink-on-paper sm:px-10">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-2xl text-purple-deep">Principles that endure</h2>
          <div className="gold-hairline my-4 max-w-20" />
          <ul className="flex flex-col gap-4">
            {PRINCIPLES.map((p) => (
              <li key={p.t} className="border-l-2 border-gold pl-4 text-lg leading-relaxed">
                <strong className="font-display font-semibold tracking-wide">{p.t}</strong> — {p.d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-2xl text-gold">Future vision</h2>
          <div className="gold-hairline my-4 max-w-20" />
          <p className="font-serif text-lg leading-8 text-muted">
            The empire is not a monument to one name. It is a set of standards, tools, and people who refuse to
            accept the average as inevitable. The future is measured by how many independent minds carry the
            same fire forward — under their own names, in their own domains, with the same refusal to negotiate
            with mediocrity.
          </p>
        </div>
      </section>

      <section
        className="px-6 py-24 text-center"
        style={{ background: "linear-gradient(135deg, #1a0a2e, #0a0612)" }}
      >
        <blockquote className="font-display text-2xl leading-snug tracking-wide text-gold sm:text-4xl">
          “Your life is the empire
          <br />
          you leave behind.”
        </blockquote>
      </section>

      <section className="bg-paper px-6 py-24 text-center text-ink-on-paper sm:px-10">
        <p className="mx-auto max-w-lg font-serif text-lg leading-8">
          The character was a vessel. The principles are transferable. What remains is the choice: to build
          something that outlives the builder, or to leave only noise.
        </p>
        <div className="mt-8">
          <Button asChild>
            <Link to="/reveal">
              The final reveal
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
