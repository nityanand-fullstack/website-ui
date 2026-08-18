import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { features } from "@/lib/content";

export default function WhyNexaFlow() {
  return (
    <section id="solutions" className="bg-mist pb-28 pt-20 lg:pb-32 lg:pt-[108px]">
      <Container>
        <Eyebrow className="text-brand-600">Why NexaFlow</Eyebrow>

        <h2 className="mt-5 max-w-[900px] text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-heading sm:text-[34px] lg:text-[41px]">
          One platform. Less operational friction.
        </h2>

        <p className="mt-4 text-[15px] leading-[1.6] text-body">
          Bring fragmented workflows into one intelligent operating layer.
        </p>

        <ul className="mt-14 grid gap-x-8 gap-y-11 sm:grid-cols-3 lg:mt-16">
          {features.map((feature) => (
            <li key={feature.number}>
              <p className="text-[28px] font-medium leading-none tracking-[-0.02em] text-brand-500 lg:text-[30px]">
                {feature.number}
              </p>
              <h3 className="mt-4 text-[18px] font-bold leading-snug tracking-[-0.01em] text-heading lg:text-[19px]">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-[270px] text-[15px] leading-[1.7] text-body">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
