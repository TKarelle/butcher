import Image from "next/image";
import type { ComponentProps, CSSProperties } from "react";

export function Photo({
  label,
  src,
  sizes = "50vw",
  className = "",
}: {
  label: string;
  src?: string;
  sizes?: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-slate ${className}`}>
        <Image src={src} alt={label} fill sizes={sizes} className="object-cover object-center" />
      </div>
    );
  }
  return (
    <div role="img" aria-label={label} className={`relative overflow-hidden bg-slate ${className}`}>
      <span className="absolute bottom-3 left-3 text-[11px] font-medium uppercase tracking-wider text-ink/45">
        {label}
      </span>
    </div>
  );
}

const masks = {
  cow: "/images/cow-mask.png",
  pig: "/images/pig-mask.png",
  sheep: "/images/sheep-mask.png",
  trio: "/images/animals-mask.png",
} as const;

const maskRatios: Record<keyof typeof masks, number> = {
  cow: 271 / 190,
  pig: 205 / 103,
  sheep: 153 / 108,
  trio: 590 / 190,
};

export function Animal({
  kind,
  className = "",
  style,
}: {
  kind: keyof typeof masks;
  className?: string;
  style?: CSSProperties;
}) {
  const url = `url(${masks[kind]})`;
  return (
    <span
      aria-hidden
      className={`mask-animal inline-block bg-current ${className}`}
      style={{ maskImage: url, WebkitMaskImage: url, aspectRatio: maskRatios[kind], ...style }}
    />
  );
}

export function Hen({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" aria-hidden className={className} fill="currentColor">
      <path d="M44 6c2-3 6-3 7 0 2-2 5 0 4 3 2 1 1 4-1 4l-1 1c2 1 4 3 5 5l-5 1c0 3-1 5-3 7 3 4 4 9 2 14-3 7-11 10-20 10-10 0-18-5-21-13C9 33 8 26 6 20c-1-4-1-9 1-12 3 3 5 7 9 9 2-5 2-9 6-11-1 5 1 9 4 11 5 3 11 3 15 0 0-4 1-8 3-11z" />
      <path d="M28 49h2v6h-4v-1h2zM36 49h2v5h2v1h-4z" />
    </svg>
  );
}

export function Knife({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden className={className} fill="currentColor">
      <path d="M2 10c0-4 3-7 7-7h30v20H14C7 23 2 17 2 10z" />
      <rect x="39" y="6" width="23" height="14" rx="3" />
      <circle cx="10" cy="11" r="2.6" className="fill-paper" />
    </svg>
  );
}

export function Loaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden className={className} fill="currentColor">
      <path d="M4 26C4 13 16 4 32 4s28 9 28 22c0 6-4 10-10 10H14C8 36 4 32 4 26z" />
    </svg>
  );
}

export function TicketLink({
  children,
  variant = "blood",
  className = "",
  ...rest
}: ComponentProps<"a"> & { variant?: "blood" | "ink" | "linen" }) {
  const styles = {
    blood: "bg-blood text-linen hover:bg-blood-deep",
    ink: "bg-ink text-linen hover:bg-ink-soft",
    linen: "bg-linen text-ink hover:bg-sky-soft",
  }[variant];
  return (
    <a
      {...rest}
      className={`ticket group inline-flex items-center gap-3 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors ${styles} ${className}`}
    >
      {children}
      <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

export function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[clamp(2.2rem,4vw,3.5rem)] uppercase leading-[0.95] tracking-[0.005em] ${className}`}>
      {children}
    </h2>
  );
}
