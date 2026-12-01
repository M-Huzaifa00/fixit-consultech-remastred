import type { FaqItem } from "@/types";

export const houstonAreas = [
  "Downtown Houston",
  "Galleria / Uptown",
  "Energy Corridor",
  "The Woodlands",
  "Sugar Land",
  "Katy",
  "Pearland",
  "Remote, anywhere in Texas",
];

export const houstonServiceBlurbs: Record<string, string> = {
  "Bookkeeping & Reporting": "Monthly close and statements for Houston businesses.",
  "CFO & Advisory": "Forecasts, budgets and board prep.",
  "Tax Preparation & Filing": "Federal, Texas and multi-state compliance.",
  "Systems & Cloud Setup": "QuickBooks, Xero and NetSuite done right.",
  "Cloud-based Accounting": "Your numbers, live, from anywhere.",
};

export const houstonFaqs: FaqItem[] = [
  { question: "Can I meet the team in person in Houston?", answer: "[Confirm with FixIT: in-person meetings at the Houston office, by appointment.]" },
  { question: "Do you handle Texas franchise tax reports?", answer: "[Confirm with FixIT: Texas franchise tax and other state filings covered.]" },
  { question: "Do you only work with Houston companies?", answer: "No. Our Houston office is part of a global team serving businesses across the U.S. and North America." },
  { question: "How quickly can we get started?", answer: "It starts with a free 30-minute consultation. We’ll outline onboarding and timing on that call." },
];
