type WordmarkProps = {
  className?: string;
};

/** "NEXAFLOW" logotype used in the navbar and the footer. */
export default function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span
      className={`text-[20px] font-extrabold uppercase leading-none tracking-[-0.015em] sm:text-[24px] ${className}`.trim()}
    >
      Nexaflow
    </span>
  );
}
