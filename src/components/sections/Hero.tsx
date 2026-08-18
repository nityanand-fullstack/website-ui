import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import HeroDashboard from "@/components/sections/HeroDashboard";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#262357]"
    >
      {/* Layered gradient: deep navy → purple → bright violet toward the corner. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: [
            "radial-gradient(115% 125% at 86% 100%, #a06bf6 0%, rgba(139,92,246,0.78) 20%, rgba(109,40,217,0.42) 44%, rgba(109,40,217,0) 70%)",
            "radial-gradient(80% 95% at 100% 0%, rgba(124,58,237,0.42) 0%, rgba(124,58,237,0) 62%)",
            "radial-gradient(95% 95% at 0% 100%, rgba(70,52,160,0.5) 0%, rgba(70,52,160,0) 68%)",
          ].join(","),
        }}
      />

      {/* Large soft background shapes */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[20%] top-[4%] h-[420px] w-[420px] rounded-full bg-white/[0.035] sm:h-[560px] sm:w-[560px]" />
        <div className="absolute -top-[34%] right-[-6%] h-[380px] w-[380px] rounded-full bg-white/[0.05] sm:h-[460px] sm:w-[460px]" />
      </div>

      <Container className="relative pb-24 pt-16 sm:pt-20 lg:pb-[196px] lg:pt-[74px]">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-4">
          {/* Copy */}
          <div>
            <Eyebrow className="text-[#bdabf5]">
              AI-Powered Operations Platform
            </Eyebrow>

            <h1 className="mt-6 text-[34px] font-extrabold leading-[1.2] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[61px]">
              <span className="block">Turn complex work</span>
              <span className="block">into simple growth.</span>
            </h1>

            <p className="mt-8 max-w-[430px] text-[15px] leading-[1.65] text-white/70 lg:text-[16px]">
              NexaFlow connects your teams, data and workflows so your business
              can move faster with less effort.
            </p>

            <div className="mt-11 flex flex-wrap items-center gap-3.5">
              <Button href="#start" variant="light">
                Start Free
              </Button>
              <Button href="#how-it-works" variant="ghostLight">
                See How It Works
              </Button>
            </div>
          </div>

          {/* Product visual */}
          <div className="lg:pl-2">
            <HeroDashboard />
          </div>
        </div>
      </Container>
    </section>
  );
}
