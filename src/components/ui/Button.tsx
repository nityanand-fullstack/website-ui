import type { ReactNode } from "react";

type Variant = "dark" | "light" | "ghostLight";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

const base =
  "inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // Navbar CTA — deep navy pill on white.
  dark: "bg-ink-900 text-white hover:bg-ink-700 focus-visible:outline-ink-900",
  // On-gradient primary — white pill with dark label.
  light:
    "bg-white text-ink-900 shadow-[0_1px_2px_rgba(16,24,40,0.08)] hover:bg-white/90 focus-visible:outline-white",
  // On-gradient secondary — hairline border, transparent fill.
  ghostLight:
    "border border-white/35 text-white hover:bg-white/10 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-5 text-[13px] sm:h-12 sm:px-8 lg:px-10",
  md: "h-[50px] px-7 text-[14px]",
  lg: "h-[54px] px-12 text-[15px]",
};

export default function Button({
  href,
  variant = "dark",
  size = "md",
  className = "",
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`.trim()}
    >
      {children}
    </a>
  );
}
