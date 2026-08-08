import type { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/cn.js";

const variants = {
  primary:
    "bg-ghost-600 text-white hover:bg-ghost-700 focus-visible:outline-ghost-600",
  secondary:
    "bg-ghost-100 text-ghost-900 hover:bg-ghost-200 focus-visible:outline-ghost-400",
  ghost:
    "bg-transparent text-ghost-700 hover:bg-ghost-100 focus-visible:outline-ghost-400",
} as const;

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-ghost font-medium",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
