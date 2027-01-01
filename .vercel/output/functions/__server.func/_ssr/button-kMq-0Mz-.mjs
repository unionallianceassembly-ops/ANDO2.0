import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as cn } from "./router-Uc8xqMST.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-kMq-0Mz-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-[var(--motion-fast)] ease-[var(--ease-smooth-out)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.98]", {
	variants: {
		variant: {
			gold: "bg-gold text-ink shadow-[0_0_24px_color-mix(in_oklab,var(--color-gold)_28%,transparent)] hover:bg-gold-bright hover:shadow-[0_0_36px_color-mix(in_oklab,var(--color-gold)_42%,transparent)]",
			outline: "border border-gold-dim text-gold bg-transparent hover:border-gold hover:bg-gold/10",
			ghost: "text-muted hover:text-fg",
			purple: "bg-purple text-fg border border-purple-soft hover:shadow-[0_0_24px_color-mix(in_oklab,var(--color-purple-glow)_40%,transparent)]"
		},
		size: {
			default: "h-11 px-7",
			sm: "h-9 px-4",
			lg: "h-12 px-8"
		}
	},
	defaultVariants: {
		variant: "gold",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
export { Button as t };
