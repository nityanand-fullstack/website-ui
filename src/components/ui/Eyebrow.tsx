import type { ReactNode } from "react";

type EyebrowProps = {
  className?: string;
  children: ReactNode;
};

/** Small uppercase label that opens most sections. */
export default function Eyebrow({ className = "", children }: EyebrowProps) {
  return (
    <p
      className={`text-[11px] font-bold uppercase leading-none tracking-[0.16em] ${className}`.trim()}
    >
      {children}
    </p>
  );
}
