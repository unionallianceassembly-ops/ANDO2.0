import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-kMq-0Mz-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-rpn5zfVi.js
var import_jsx_runtime = require_jsx_runtime();
function Entrance() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-dvh overflow-hidden bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0",
			style: { background: "radial-gradient(ellipse 60% 50% at 85% 40%, color-mix(in oklab, var(--color-purple-deep) 22%, transparent), transparent 60%)" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative grid min-h-dvh grid-cols-1 items-center px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-4 text-[0.7rem] uppercase tracking-[0.25em] text-gold",
							children: "01 — The Entrance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-4xl font-semibold leading-[1.08] tracking-wide text-fg sm:text-6xl lg:text-7xl",
							children: [
								"Every empire",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"begins with",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "not-italic text-gold",
									children: "a mind."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-md text-base font-light text-muted",
							children: "Enter the world of White Devil — a story of identity, discipline, ambition, and legacy."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/identity",
									children: ["Enter the story", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/identity",
									children: "Discover White Devil"
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 hidden flex-col items-end justify-center lg:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 w-px bg-linear-to-b from-transparent via-gold to-transparent opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col items-center gap-3 opacity-70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-[0.65rem] tracking-[0.4em] text-gold-dim",
							children: "WHITE DEVIL"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "absolute bottom-8 left-6 flex items-center gap-3 text-[0.65rem] tracking-[0.2em] text-muted/70 sm:left-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Premium digital experience" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gold-dim",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Est. 2025" })
					]
				})
			]
		})]
	});
}
//#endregion
export { Entrance as component };
