import Container from "@/components/ui/Container";
import { trustedLogos } from "@/lib/content";

export default function TrustedTeams() {
  return (
    <section className="bg-white py-12">
      <Container>
        <p className="text-center text-[11px] font-semibold uppercase leading-none tracking-[0.38em] text-[#9aa0ae]">
          Trusted by modern teams
        </p>

        <ul className="mx-auto mt-8 flex max-w-[980px] flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:mt-9 sm:justify-between sm:gap-x-6">
          {trustedLogos.map((logo) => (
            <li
              key={logo.name}
              className={`text-[18px] text-[#1f2637] sm:text-[20px] ${logo.className}`}
            >
              {logo.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
