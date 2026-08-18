import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function CTA() {
  return (
    <section id="demo" className="bg-mist-50 py-20 lg:py-[86px]">
      <Container>
        <div
          className="relative isolate overflow-hidden rounded-[28px] px-6 py-16 text-center sm:px-10 sm:py-[72px] lg:rounded-[32px]"
          style={{
            backgroundColor: "#1b1743",
            backgroundImage: [
              "radial-gradient(110% 135% at 88% 108%, #9a63f5 0%, rgba(139,92,246,0.82) 20%, rgba(109,40,217,0.38) 46%, rgba(109,40,217,0) 72%)",
              "radial-gradient(70% 100% at 2% 0%, rgba(23,20,58,0.95) 0%, rgba(23,20,58,0) 62%)",
            ].join(","),
          }}
        >
          <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[44px]">
            <span className="block">Ready to simplify the way</span>
            <span className="block">your team works?</span>
          </h2>

          <p className="mt-5 text-[14px] leading-[1.6] text-white/70 lg:text-[15px]">
            See what NexaFlow can do for your organization.
          </p>

          <div className="mt-9 flex justify-center">
            <Button href="#book" variant="light" size="lg">
              Book a Demo
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
