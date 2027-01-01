import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-kMq-0Mz-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/identity-BpQujzYB.js
var import_jsx_runtime = require_jsx_runtime();
var CARDS = [
	{
		title: "Who is White Devil?",
		body: "A figure of disciplined power — white hair, purple eyes, golden armor. Not chaos, but controlled force. A symbol of ambition that refuses to break."
	},
	{
		title: "Personality",
		body: "Calculated. Unyielding. Quiet intensity. He speaks little, acts with precision. Presence alone commands the room."
	},
	{
		title: "Strengths",
		body: "Strategic vision, iron discipline, the ability to turn pressure into fuel, and an unshakable sense of purpose."
	},
	{
		title: "Weaknesses",
		body: "Isolation. The weight of perfection. Trust is rare. The same fire that builds can burn the self."
	},
	{
		title: "Values",
		body: "Discipline over talent. Legacy over applause. Clarity over noise. Results over promises."
	},
	{
		title: "Vision",
		body: "To build something that outlives the self — an empire of ideas, systems, and people who refuse mediocrity."
	}
];
function Identity() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-dvh bg-ink-soft pt-[72px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-h-[calc(100dvh-72px)] lg:grid-cols-[42%_58%]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "relative min-h-[42vh] overflow-hidden border-b border-border-gold bg-ink lg:min-h-0 lg:border-b-0 lg:border-r",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/art/standing.png",
						alt: "White Devil standing before a gothic citadel",
						className: "character-portrait"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0",
						style: { background: "linear-gradient(to right, transparent 70%, color-mix(in oklab, var(--color-ink-soft) 45%, transparent)), linear-gradient(to top, color-mix(in oklab, var(--color-ink) 35%, transparent), transparent 30%)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute bottom-8 left-5 hidden font-display text-xs tracking-[0.5em] text-gold [writing-mode:vertical-rl] rotate-180 lg:block",
						children: "WHITE DEVIL"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-5 py-10 sm:px-10 lg:overflow-y-auto lg:py-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[0.7rem] uppercase tracking-[0.25em] text-gold",
						children: "02 — The Identity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-3 max-w-lg font-display text-xl font-semibold leading-snug text-fg sm:text-2xl",
						children: ["White Devil is not a monster.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-gold",
							children: "He is a mind forged by experience."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2",
						children: CARDS.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "border border-border-gold border-l-[3px] border-l-gold bg-surface p-5 transition-shadow duration-[var(--motion-fast)] hover:shadow-[0_0_24px_color-mix(in_oklab,var(--color-purple)_18%,transparent)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-sm tracking-wide text-gold",
								children: card.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: card.body
							})]
						}, card.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/origin",
								children: ["Continue to origin", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						})
					})
				]
			})]
		})
	});
}
//#endregion
export { Identity as component };
