/**
 * Single source of truth for the page copy. Keeping it here keeps the
 * section components focused on layout and makes the markup easy to scan.
 */

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#resources" },
  { label: "Pricing", href: "#pricing" },
  { label: "Company", href: "#company" },
];

export const trustedLogos = [
  { name: "vertex", className: "lowercase font-semibold tracking-tight" },
  { name: "northstar", className: "lowercase font-medium tracking-tight" },
  { name: "Axiom", className: "font-semibold tracking-tight" },
  { name: "MOTION", className: "uppercase font-medium tracking-[0.02em]" },
  { name: "LUMEN", className: "uppercase font-medium tracking-[0.06em]" },
];

export const features = [
  {
    number: "01",
    title: "Connect your tools",
    description:
      "Integrate the systems your team already uses without rebuilding your technology stack.",
  },
  {
    number: "02",
    title: "Automate repetitive work",
    description:
      "Replace manual handoffs with reliable workflows and intelligent decision support.",
  },
  {
    number: "03",
    title: "Measure what matters",
    description:
      "See performance, bottlenecks and opportunities from a single operational view.",
  },
];

export type FooterColumn = { title: string; links: NavLink[] };

export const footerColumns: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Solutions", href: "#solutions" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#blog" },
      { label: "Guides", href: "#guides" },
      { label: "Help Center", href: "#help" },
    ],
  },
];
