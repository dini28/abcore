import { cn } from "@/lib/utils";

type Tone = "ink" | "white";

const SRC = {
  ink: {
    mark: "/logo-mark.svg",
    wordmark: "/logo-wordmark.svg",
    lockup: "/logo-lockup.svg",
  },
  white: {
    mark: "/logo-mark-white.svg",
    wordmark: "/logo-wordmark-white.svg",
    lockup: "/logo-lockup-white.svg",
  },
} as const;

type LogoProps = {
  tone?: Tone;
  className?: string;
  /** Decorative when the surrounding link or heading already names the brand. */
  decorative?: boolean;
};

export function LogoMark({ tone = "ink", className, decorative = true }: LogoProps) {
  return (
    // SVG marks stay sharp at any size; next/image is unnecessary here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SRC[tone].mark}
      alt={decorative ? "" : "AB core"}
      width={512}
      height={512}
      className={cn("block h-auto w-auto", className)}
      draggable={false}
    />
  );
}

export function LogoWordmark({ tone = "ink", className, decorative = true }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SRC[tone].wordmark}
      alt={decorative ? "" : "AB core"}
      width={640}
      height={142}
      className={cn("block h-auto w-auto", className)}
      draggable={false}
    />
  );
}

export function LogoLockup({ tone = "ink", className, decorative = true }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SRC[tone].lockup}
      alt={decorative ? "" : "AB core"}
      width={583}
      height={640}
      className={cn("block h-auto w-auto", className)}
      draggable={false}
    />
  );
}
