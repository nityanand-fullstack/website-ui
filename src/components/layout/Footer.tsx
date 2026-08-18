import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import { footerColumns } from "@/lib/content";

export default function Footer() {
  return (
    <footer id="company" className="bg-ink-950 pb-20 pt-20 lg:pb-36 lg:pt-[140px]">
      <Container>
        <div className="grid gap-12 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-6 lg:gap-y-8">
          <div className="sm:col-span-3 lg:col-span-1">
            <Wordmark className="text-white" />
            <p className="mt-4 max-w-[250px] text-[13px] leading-[1.6] text-[#8b96a8]">
              The operating layer for modern teams.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-white">
                {column.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-[#8b96a8] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/[0.08] pt-8 text-[12px] text-[#7c8798] sm:flex-row sm:items-center sm:justify-between lg:mt-20 lg:pt-12">
          <p>&copy; 2025 NexaFlow. Design reference.</p>
          <p className="flex items-center gap-2">
            <a href="#privacy" className="transition-colors hover:text-white">
              Privacy
            </a>
            <span aria-hidden>&middot;</span>
            <a href="#terms" className="transition-colors hover:text-white">
              Terms
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
