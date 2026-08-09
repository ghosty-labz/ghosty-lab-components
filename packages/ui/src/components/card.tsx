import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "../lib/cn.js";

/*
 * Base UI has no Card primitive, so these are built with its `useRender` hook.
 * That gives them the same `render` prop as every other Base UI component:
 * the element can be swapped for another tag or composed with a link.
 */

export type CardProps = useRender.ComponentProps<"div">;

export function Card({ render, className, ...props }: CardProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "rounded-ghost border border-ghost-200 bg-white p-6 shadow-sm",
          className,
        ),
      },
      props,
    ),
  });
}

export type CardTitleProps = useRender.ComponentProps<"h3">;

export function CardTitle({ render, className, ...props }: CardTitleProps) {
  return useRender({
    defaultTagName: "h3",
    render,
    props: mergeProps<"h3">(
      { className: cn("text-base font-semibold text-ghost-950", className) },
      props,
    ),
  });
}

export type CardDescriptionProps = useRender.ComponentProps<"p">;

export function CardDescription({
  render,
  className,
  ...props
}: CardDescriptionProps) {
  return useRender({
    defaultTagName: "p",
    render,
    props: mergeProps<"p">(
      { className: cn("mt-1 text-sm text-ghost-600", className) },
      props,
    ),
  });
}
