import { FileText, Layers, Plug, RotateCcw, ShieldCheck, Users } from "lucide-react";
import type { FaqItem, IconCard } from "@/types";

export type PlanTier = {
  name: string;
  audience: string;
  includes: string[];
  recommended?: boolean;
  custom?: boolean;
};

export const plans: PlanTier[] = [
  {
    name: "Essentials",
    audience: "Clean books for early-stage teams.",
    includes: ["Monthly bookkeeping & reconciliation", "Monthly financial statements", "Dedicated accountant", "QuickBooks or Xero"],
  },
  {
    name: "Growth",
    audience: "For funded startups and growing businesses.",
    includes: ["Everything in Essentials", "Accrual-basis accounting", "Tax preparation & filing", "Real-time dashboard & KPIs", "Quarterly review call"],
    recommended: true,
  },
  {
    name: "CFO Suite",
    audience: "For teams preparing for a raise or board.",
    includes: ["Everything in Growth", "Forecasting & budgeting", "Board & investor reporting", "Fractional CFO hours", "Due diligence support"],
  },
  {
    name: "Custom",
    audience: "Multi-entity, NetSuite or white-label needs.",
    includes: ["Multi-entity consolidation", "NetSuite implementation", "Multi-state tax", "White-label for CPA firms", "Custom reporting"],
    custom: true,
  },
];

export type FeatureValue = boolean | string;
export type FeatureGroup = { group: string; rows: Array<{ label: string; values: [FeatureValue, FeatureValue, FeatureValue, FeatureValue] }> };

export const planColumns = ["Essentials", "Growth", "CFO Suite", "Custom"];

export const featureMatrix: FeatureGroup[] = [
  {
    group: "Bookkeeping",
    rows: [
      { label: "Monthly reconciliation", values: [true, true, true, true] },
      { label: "Financial statements", values: [true, true, true, true] },
      { label: "Accrual-basis accounting", values: [false, true, true, true] },
      { label: "Close timeline", values: ["[__] days", "[__] days", "[__] days", "Custom"] },
      { label: "Entities included", values: ["1", "1", "Up to [__]", "Unlimited"] },
    ],
  },
  {
    group: "Tax",
    rows: [
      { label: "Federal & state filing", values: [false, true, true, true] },
      { label: "Quarterly estimates", values: [false, true, true, true] },
      { label: "R&D tax credit support", values: [false, false, true, true] },
    ],
  },
  {
    group: "CFO & Advisory",
    rows: [
      { label: "Real-time dashboard", values: [false, true, true, true] },
      { label: "Forecasting & budgeting", values: [false, false, true, true] },
      { label: "Board & investor reporting", values: [false, false, true, true] },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Dedicated accountant", values: [true, true, true, true] },
      { label: "Review calls", values: ["On request", "Quarterly", "Monthly", "Custom"] },
    ],
  },
];

export const addOns: Array<IconCard & { recurring: boolean }> = [
  { title: "Catch-up bookkeeping", body: "Bring months or years of books current.", recurring: false, icon: RotateCcw },
  { title: "Payroll processing", body: "Run payroll and file payroll taxes on time.", recurring: true, icon: Users },
  { title: "Multi-entity consolidation", body: "One consolidated view across entities.", recurring: true, icon: Layers },
  { title: "NetSuite implementation", body: "Migration, configuration and training.", recurring: false, icon: Plug },
  { title: "Sales tax filing", body: "Multi-state sales tax registration and returns.", recurring: true, icon: FileText },
  { title: "Audit support", body: "Schedules and responses for your auditors.", recurring: false, icon: ShieldCheck },
];

export const pricingFaqs: FaqItem[] = [
  { question: "How is my plan priced?", answer: "Plans are based on monthly transaction volume, number of entities and the services you need. We confirm your price on the free consultation, before any commitment." },
  { question: "Are there setup or onboarding fees?", answer: "[Confirm with FixIT: whether onboarding and clean-up are included or quoted separately.]" },
  { question: "Can I change plans later?", answer: "Yes. Move up or down a tier at the start of any month." },
  { question: "Is there a long-term contract?", answer: "No. Plans are month to month. Annual billing is optional and comes with a discount." },
  { question: "What if I’m behind on my books?", answer: "We quote catch-up work separately so your monthly price stays predictable." },
  { question: "Do you offer white-label pricing for CPA firms?", answer: "Yes. Talk to us about volume-based pricing for outsourced and white-label work." },
];
