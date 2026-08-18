import type { ReactNode } from "react";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const workflowDots = [
  "bg-brand-400",
  "bg-[#60a5fa]",
  "bg-[#34d399]",
  "bg-chart-amber",
];

const bars = [
  { height: "38%", tone: "from-brand-600 to-brand-500" },
  { height: "54%", tone: "from-brand-600 to-brand-500" },
  { height: "70%", tone: "from-brand-500 to-brand-400" },
  { height: "86%", tone: "from-brand-500 to-brand-400" },
  { height: "100%", tone: "from-brand-400 to-brand-300" },
];

function CardShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-[18px] border border-white/[0.07] bg-ink-800 p-6 sm:p-9">
      <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-white lg:text-[20px]">
        {title}
      </h3>
      <p className="mt-3 max-w-[290px] text-[14px] leading-[1.6] text-body-dark">
        {description}
      </p>
      <div className="mt-7 rounded-[14px] border border-white/[0.05] bg-[#0b1220] px-5 py-4 sm:px-6">
        {children}
      </div>
    </article>
  );
}

export default function Platform() {
  return (
    <section id="platform" className="bg-ink-900 pb-24 pt-20 lg:pb-[88px] lg:pt-[100px]">
      <Container>
        <Eyebrow className="text-brand-400">The Platform</Eyebrow>

        <h2 className="mt-5 max-w-[900px] text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[35px] lg:text-[46px]">
          Designed for teams that move fast.
        </h2>

        <p className="mt-4 text-[16px] leading-[1.6] text-body-dark">
          Everything you need to orchestrate modern operations.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          <CardShell
            title="Workflow automation"
            description="Build repeatable workflows with triggers, conditions and actions."
          >
            <div aria-hidden className="flex h-12 w-[82%] items-center">
              {workflowDots.map((tone, index) => (
                <div key={tone} className="flex flex-1 items-center last:flex-none">
                  <span className={`h-3 w-3 shrink-0 rounded-full ${tone}`} />
                  {index < workflowDots.length - 1 && (
                    <span className="h-px flex-1 bg-white/15" />
                  )}
                </div>
              ))}
            </div>
          </CardShell>

          <CardShell
            title="Intelligent insights"
            description="Turn operational data into clear actions with real-time dashboards."
          >
            <div aria-hidden className="flex h-12 items-end gap-16 sm:gap-28">
              <div className="flex h-full items-end gap-[6px]">
                {bars.map((bar) => (
                  <span
                    key={bar.height}
                    style={{ height: bar.height }}
                    className={`w-[8px] rounded-[2px] bg-gradient-to-t ${bar.tone}`}
                  />
                ))}
              </div>
              <span className="pb-0.5 text-[12px] leading-none text-[#cbd5e1]">
                +28% efficiency
              </span>
            </div>
          </CardShell>
        </div>
      </Container>
    </section>
  );
}
