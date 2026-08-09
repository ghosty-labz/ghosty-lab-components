import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "../lib/cn.js";

/*
 * The brand green is light, so primary takes dark ink rather than white
 * (12.6:1 against ghost-950, 1.6:1 against white). Focus rings use the -700
 * step for the same reason: it is the first one that clears 3:1 on a pale page.
 */
const variants = {
  primary:
    "bg-ghosty-labz-green text-ghost-950 hover:bg-ghosty-labz-green-500 active:bg-ghosty-labz-green-600",
  secondary:
    "bg-ghost-100 text-ghost-900 hover:bg-ghost-200",
  ghost:
    "bg-transparent text-ghost-700 hover:bg-ghost-100",
} as const;

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** The state Base UI exposes to `className` / `style` / `render` callbacks. */
export type ButtonState = BaseButton.State;

export interface ButtonProps extends BaseButton.Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * A button built on Base UI's unstyled `Button`, so it keeps that component's
 * disabled/focus handling and its `render` prop for composing with links.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  nativeButton = true,
  type,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      nativeButton={nativeButton}
      // A bare <button> submits its form by default; this library's does not.
      // Rendered as anything else (a link, say), `type` has no business there.
      type={type ?? (nativeButton ? "button" : undefined)}
      className={(state) =>
        cn(
          "inline-flex items-center justify-center gap-2 rounded-ghost font-medium",
          "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
          "focus-visible:outline-ghosty-labz-green-700",
          "data-disabled:pointer-events-none data-disabled:opacity-50",
          variants[variant],
          sizes[size],
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}
