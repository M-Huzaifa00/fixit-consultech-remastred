import { routes } from "@/lib/routes";
import type { Article } from "@/types";

export const blogCategories = ["All", "Bookkeeping", "Tax", "CFO", "SaaS", "Systems"] as const;
export type BlogCategory = (typeof blogCategories)[number];

/**
 * Only the Series A guide has a written article in the design; every card links
 * to that template until the other posts are written.
 */
export const articles: Article[] = [
  { slug: "startup-tax-deadlines", href: routes.seriesA, category: "Tax", readTime: "6 min read", title: "Startup tax deadlines checklist", excerpt: "Every federal and common state deadline for the year, in one list.", cover: "indigo" },
  { slug: "cash-runway", href: routes.seriesA, category: "CFO", readTime: "7 min read", title: "Cash runway: how to calculate it, and extend it", excerpt: "The formula, the common mistakes, and five levers that buy you months.", cover: "amber" },
  { slug: "cash-vs-accrual", href: routes.seriesA, category: "Bookkeeping", readTime: "5 min read", title: "Cash vs. accrual: when to switch", excerpt: "Why investors expect accrual books, and how to move without the pain.", cover: "emerald" },
  { slug: "deferred-revenue-saas", href: routes.seriesA, category: "SaaS", readTime: "8 min read", title: "Deferred revenue for SaaS, explained simply", excerpt: "Annual contracts, monthly recognition, and the schedule that ties them together.", cover: "indigo" },
  { slug: "quickbooks-to-netsuite", href: routes.seriesA, category: "Systems", readTime: "6 min read", title: "QuickBooks to NetSuite: signs you’re ready", excerpt: "Entities, volume and reporting needs that say it’s time to upgrade.", cover: "slate" },
  { slug: "multi-state-nexus", href: routes.seriesA, category: "Tax", readTime: "9 min read", title: "Multi-state nexus for remote teams", excerpt: "Hiring in a new state can create tax obligations. Here’s what to watch.", cover: "amber" },
];

export const coverStyles: Record<Article["cover"], { bg: string; accent: string }> = {
  indigo: { bg: "bg-indigo-50", accent: "bg-indigo-600" },
  amber: { bg: "bg-amber-50", accent: "bg-amber-600" },
  emerald: { bg: "bg-emerald-50", accent: "bg-emerald-600" },
  slate: { bg: "bg-slate-100", accent: "bg-slate-700" },
};

export const featuredArticle = {
  href: routes.seriesA,
  title: "Preparing your books for Series A",
  excerpt: "What investors check in diligence, what usually goes wrong, and an 8-point checklist to fix it before the term sheet.",
  readTime: "9 min read",
};

export const seriesAToc = [
  { id: "what", label: "What investors check" },
  { id: "wrong", label: "Where books go wrong" },
  { id: "checklist", label: "Readiness checklist" },
  { id: "timeline", label: "How long it takes" },
  { id: "next", label: "What to do next" },
];

export const seriesAChecklist = [
  "Switch to accrual-basis accounting, and restate prior periods",
  "Reconcile every bank, card and payment-processor account",
  "Build a deferred revenue schedule for annual or multi-year contracts",
  "Separate payroll into departments and cost of revenue",
  "Remove personal and non-business expenses",
  "Tie SaaS metrics to the general ledger",
  "Confirm tax filings are current at the federal and state level",
  "Organize contracts, cap table and filings in one data room",
];

export const relatedReading = [
  { meta: "Tax · 6 min read", title: "Startup tax deadlines checklist", cover: "bg-indigo-50" },
  { meta: "Bookkeeping · 5 min read", title: "Cash vs. accrual: when to switch", cover: "bg-emerald-50" },
  { meta: "CFO · 7 min read", title: "Cash runway: how to calculate it, and extend it", cover: "bg-amber-50" },
];
