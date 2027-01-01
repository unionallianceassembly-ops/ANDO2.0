import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-[var(--motion-fast)] ease-[var(--ease-smooth-out)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.98]",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink shadow-[0_0_24px_color-mix(in_oklab,var(--color-gold)_28%,transparent)] hover:bg-gold-bright hover:shadow-[0_0_36px_color-mix(in_oklab,var(--color-gold)_42%,transparent)]",
        outline:
          "border border-gold-dim text-gold bg-transparent hover:border-gold hover:bg-gold/10",
        ghost: "text-muted hover:text-fg",
        purple:
          "bg-purple text-fg border border-purple-soft hover:shadow-[0_0_24px_color-mix(in_oklab,var(--color-purple-glow)_40%,transparent)]",
      },
      size: {
        default: "h-11 px-7",
        sm: "h-9 px-4",
        lg: "h-12 px-8",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
