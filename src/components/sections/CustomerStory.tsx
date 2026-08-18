import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

export default function CustomerStory() {
  return (
    <section id="resources" className="bg-lavender pb-[52px] pt-20">
      <Container className="text-center">
        <Eyebrow className="text-brand-600">Customer Story</Eyebrow>

        <blockquote className="mx-auto mt-6 max-w-[820px]">
          <p className="text-[23px] font-bold leading-[1.42] tracking-[-0.02em] text-heading sm:text-[28px] lg:text-[32px]">
            <span className="block">&ldquo;We reduced operational overhead</span>
            <span className="block">and finally got one source of truth.&rdquo;</span>
          </p>
          <footer className="mt-6 text-[13px] text-body">
            Sarah Chen&nbsp; &middot;&nbsp; COO, Northstar
          </footer>
        </blockquote>

        <p className="mt-5 text-[42px] font-extrabold leading-none tracking-[-0.02em] text-brand-600 lg:text-[52px]">
          41%
        </p>
        <p className="mt-3 text-[14px] text-body">
          less time spent on manual processes
        </p>
      </Container>
    </section>
  );
}
