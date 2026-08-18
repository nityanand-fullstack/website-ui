import Button from "@/components/ui/Button";
import Wordmark from "@/components/ui/Wordmark";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="relative">
        {/* Soft lavender bloom that bleeds in from the top-right corner. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-[150px] right-[6%] h-[260px] w-[260px] rounded-full bg-[#f4f0fe]" />
        </div>

        <div className="container-page relative flex h-[72px] items-center">
          <a href="#top" className="text-ink-900">
            <Wordmark />
          </a>

          <nav
            aria-label="Main"
            className="ml-auto mr-8 hidden items-center gap-6 lg:flex lg:mr-[124px]"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] text-[#565d6d] transition-colors hover:text-ink-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
            <Button href="#demo" variant="dark" size="sm">
              Book a Demo
            </Button>

            {/* CSS-only mobile menu — no client component required. */}
            <details className="nav-disclosure lg:hidden">
              <summary
                aria-label="Toggle navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink-900 hover:bg-mist"
              >
                <svg
                  className="nav-icon-open h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                <svg
                  className="nav-icon-close h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </summary>

              <nav
                aria-label="Mobile"
                className="absolute inset-x-0 top-full border-t border-black/5 bg-white px-6 pb-6 pt-2 shadow-[0_16px_32px_-16px_rgba(16,24,40,0.18)]"
              >
                <ul className="flex flex-col">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="block py-3 text-[15px] text-[#565d6d]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </div>

      {/*
        Collapse the mobile disclosure once a link is chosen. Kept as a tiny
        inline listener so the navbar stays a Server Component; navigation to
        the anchor is left untouched.
      */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var a=t.closest('.nav-disclosure a');if(!a)return;var d=a.closest('details');if(d)d.open=false});",
        }}
      />
    </header>
  );
}
