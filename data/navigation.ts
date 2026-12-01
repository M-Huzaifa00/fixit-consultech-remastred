import { Activity, BookOpen, Building2, ChartLine, Cloud, FileText, Heart, Plug, Users, Zap } from "lucide-react";
import { routes } from "@/lib/routes";
import type { FooterGroup, MenuItem, NavLink, Office, Stage } from "@/types";

export const announcement = {
  badge: "New",
  text: "Bundle bookkeeping, tax & CFO. One team, one monthly plan.",
  cta: { label: "Book a call →", href: routes.consultation },
};

/** Top-level links shown between the two mega-menu buttons. */
export const primaryLinks: { before: NavLink[]; after: NavLink[] } = {
  before: [{ label: "Why FixIT", href: routes.about }],
  after: [
    { label: "Customers", href: routes.reviews },
    { label: "Pricing", href: routes.pricing },
    { label: "Resources", href: routes.resources },
  ],
};

export const serviceMenu: MenuItem[] = [
  { name: "Bookkeeping & Reporting", description: "Monthly categorization, reconciliation and statements", href: routes.bookkeeping, icon: BookOpen },
  { name: "CFO & Advisory", description: "Forecasting, budgeting and board prep", href: routes.bookkeeping, icon: ChartLine },
  { name: "Tax Preparation & Filing", description: "Federal, state and local compliance", href: routes.bookkeeping, icon: FileText },
  { name: "Systems & Cloud Setup", description: "QuickBooks, Xero and NetSuite, payroll, clean-ups", href: routes.bookkeeping, icon: Plug },
  { name: "Cloud-based Accounting", description: "Your numbers, anywhere, always current", href: routes.bookkeeping, icon: Cloud },
];

export const industryMenu: MenuItem[] = [
  { name: "SaaS & Tech", description: "Revenue recognition, ARR and R&D credits", href: routes.saas, icon: Zap },
  { name: "CPA Firms", description: "White-label and outsourcing support", href: routes.saas, icon: Users },
  { name: "Real Estate", description: "Property-level books and investor reporting", href: routes.saas, icon: Building2 },
  { name: "Veterinary", description: "Multi-clinic consolidation and inventory", href: routes.saas, icon: Heart },
  { name: "Healthcare", description: "Payer reconciliation and provider pay", href: routes.saas, icon: Activity },
];

export const stages: Stage[] = [
  { name: "Startups", description: "Pre-seed → Series C", href: routes.saas },
  { name: "Growing businesses", description: "Multi-entity, multi-state", href: routes.saas },
  { name: "Services & Agencies", description: "Consultants, creative firms", href: routes.saas },
];

export const featuredService = {
  eyebrow: "Featured",
  title: "See how we close your books in 10 days",
  done: ["Bank & card reconciliation", "Accruals & adjustments"],
  pending: "Financial statements",
  cta: "Watch the close →",
  href: routes.bookkeeping,
};

export const offices: Office[] = [
  { label: "Miami Lakes, FL", city: "Miami Lakes, FL", shortCity: "Miami Lakes", country: "United States", timezone: "Eastern Time", href: routes.offices },
  { label: "Houston, TX", city: "Houston, TX", shortCity: "Houston", country: "United States", timezone: "Central Time", href: routes.houston },
  { label: "Vancouver, BC", city: "Vancouver, BC", shortCity: "Vancouver", country: "Canada", timezone: "Pacific Time", href: routes.offices },
  { label: "Islamabad, PK", city: "Islamabad", shortCity: "Islamabad", country: "Pakistan", timezone: "Pakistan Time", href: routes.offices },
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Services",
    links: serviceMenu.map((s) => ({ label: s.name, href: s.href })),
  },
  {
    title: "Industries",
    links: industryMenu.map((i) => ({ label: i.name, href: i.href })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: routes.about },
      { label: "Why FixIT", href: routes.about },
      { label: "Careers", href: routes.careers },
      { label: "Partners", href: routes.about },
      { label: "Customers", href: routes.reviews },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: routes.resources },
      { label: "Guides", href: routes.resources },
      { label: "FAQ", href: routes.faq },
      { label: "Pricing", href: routes.pricing },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "Miami Lakes, FL", href: routes.offices },
      { label: "Houston, TX", href: routes.houston },
      { label: "Vancouver, Canada", href: routes.offices },
      { label: "Islamabad, Pakistan", href: routes.offices },
    ],
  },
];

export const footerLegal: NavLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Security", href: routes.security },
];

export const socialLinks: NavLink[] = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "Facebook", href: "#" },
];
