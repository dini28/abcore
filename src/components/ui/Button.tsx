"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ink" | "ghost" | "lime" | "inverse" | "inverse-outline";

const styles: Record<Variant, string> = {
  primary: "border-ink bg-ink text-canvas hover:bg-canvas hover:text-ink",
  lime: "border-ink bg-ink text-canvas hover:bg-canvas hover:text-ink",
  ink: "border-ink bg-ink text-canvas hover:bg-canvas hover:text-ink",
  secondary: "border-ink bg-transparent text-ink hover:bg-ink hover:text-canvas",
  ghost: "border-transparent bg-transparent text-ink hover:text-accent",
  /* on ink surfaces */
  inverse: "border-canvas bg-canvas text-ink hover:bg-transparent hover:text-canvas",
  "inverse-outline": "border-canvas/50 bg-transparent text-canvas hover:border-canvas hover:bg-canvas hover:text-ink",
};

const base =
  "group inline-flex items-center justify-center gap-2 border px-4 py-2.5 font-mono text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

interface CommonProps {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
  external?: boolean;
}

type LinkButtonProps = CommonProps & { href: string };
type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", arrow = false, className, children, external } = props;
  const classes = cn(base, styles[variant], className);
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (typeof props.href === "string") {
    return (
      <Link
        href={props.href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </Link>
    );
  }

  const { variant: _v, arrow: _a, className: _c, children: _ch, external: _e, ...rest } = props;
  void _v;
  void _a;
  void _c;
  void _ch;
  void _e;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
