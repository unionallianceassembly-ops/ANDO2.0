import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as cn } from "./router-Uc8xqMST.mjs";
import { t as Button } from "./button-kMq-0Mz-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/philosophy-Dwd1wcYc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PRINCIPLES = [
	{
		n: "01",
		title: "Discipline",
		def: "The daily refusal to negotiate with the weaker self.",
		lesson: "Consistency compounds. Mood is irrelevant; systems are not.",
		action: "Define non-negotiables. Execute them before the day begins."
	},
	{
		n: "02",
		title: "Vision",
		def: "Seeing the finished structure while still holding the first brick.",
		lesson: "Without a clear end-state, effort scatters into noise.",
		action: "Write the vision in one sentence. Revisit it weekly."
	},
	{
		n: "03",
		title: "Courage",
		def: "Acting while the outcome remains uncertain.",
		lesson: "Fear is data, not a veto. The cost of inaction compounds faster.",
		action: "Take one irreversible step toward the vision this week."
	},
	{
		n: "04",
		title: "Strategy",
		def: "Choosing where to apply force so that force multiplies.",
		lesson: "Busy is not the same as effective. Focus is a weapon.",
		action: "Audit every commitment. Keep only what moves the needle."
	},
	{
		n: "05",
		title: "Patience",
		def: "The capacity to delay gratification without losing intensity.",
		lesson: "Real timelines are longer than the mind wants to accept.",
		action: "Measure progress in months and years, not days."
	},
	{
		n: "06",
		title: "Leadership",
		def: "Creating conditions where others rise to their highest standard.",
		lesson: "You cannot lead what you have not first mastered in yourself.",
		action: "Model the behavior you demand. Speak less. Demonstrate more."
	},
	{
		n: "07",
		title: "Legacy",
		def: "Building systems and people that continue after you are gone.",
		lesson: "Personal glory is temporary. Structures endure.",
		action: "Document. Teach. Transfer ownership of the vision."
	}
];
function Philosophy() {
	const [open, setOpen] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-dvh px-5 pb-20 pt-28 sm:px-8",
		style: { background: "linear-gradient(165deg, #0a0612 0%, #12081f 40%, #050508 100%)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto max-w-3xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[0.7rem] uppercase tracking-[0.25em] text-gold",
						children: "04 — The Philosophy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-3 font-display text-3xl font-semibold tracking-wide text-fg sm:text-4xl",
						children: [
							"Control your mind.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Control your direction."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Select a principle to reveal the lesson and the action."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: PRINCIPLES.map((p) => {
					const isOpen = open === p.n;
					const wide = p.n === "07";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOpen(isOpen ? null : p.n),
						className: cn("flex min-h-52 w-full flex-col justify-between rounded-sm border p-5 text-left transition-[border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-smooth-out)]", isOpen ? "border-gold bg-purple-deep/50" : "border-purple-glow/25 bg-surface hover:border-purple-glow/50", wide && "sm:col-span-2 lg:col-span-3 lg:mx-auto lg:max-w-md"),
						"aria-pressed": isOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl text-purple-glow/70",
							children: p.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg tracking-[0.12em] text-gold",
							children: p.title
						}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[0.7rem] uppercase tracking-[0.18em] text-gold",
								children: "Lesson"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-fg",
								children: p.lesson
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[0.7rem] uppercase tracking-[0.18em] text-gold",
								children: "Action"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-fg",
								children: p.action
							})] })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: p.def
						})] })]
					}, p.n);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/mind",
						children: ["Enter the mind", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
					})
				})
			})
		]
	});
}
//#endregion
export { Philosophy as component };
