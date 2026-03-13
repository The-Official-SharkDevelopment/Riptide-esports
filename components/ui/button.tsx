import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CommonProps = {
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  children: ReactNode;
};

export type ButtonProps =
  | (CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | (CommonProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>);

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30 hover:bg-cyan-300 active:bg-cyan-200",
    outline:
      "border border-cyan-400/70 bg-slate-950/40 text-cyan-100 hover:bg-cyan-500/10 hover:border-cyan-300",
    ghost: "text-slate-200 hover:bg-slate-800/70",
  };

  const mergedClassName = cn(base, variants[variant], className);

  if ("href" in props && typeof props.href === "string") {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={mergedClassName} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={mergedClassName} {...props}>
      {children}
    </button>
  );
}

