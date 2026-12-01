import { AlignLeft, Check, Clock, FileText, RotateCcw, Wallet } from "lucide-react";
import type { FaqItem, IconCard, Step } from "@/types";

export type CloseTask = { name: string; status: "done" | "review" | "next" };

export const closeTasks: CloseTask[] = [
  { name: "Bank feeds synced", status: "done" },
  { name: "Transactions categorized", status: "done" },
  { name: "Bank & card accounts reconciled", status: "done" },
  { name: "Payroll journal posted", status: "done" },
  { name: "Accruals & prepaids booked", status: "done" },
  { name: "AP & AR aging reviewed", status: "done" },
  { name: "Revenue reconciled", status: "done" },
  { name: "Reviewer sign-off", status: "review" },
  { name: "Statements delivered", status: "next" },
];

export const included: IconCard[] = [
  { title: "Transaction categorization", body: "Every transaction coded to the right account, every month.", icon: AlignLeft },
  { title: "Bank & card reconciliation", body: "Balances that match your bank, down to the cent.", icon: Check },
  { title: "Payables & receivables", body: "Know who you owe and who owes you, with aging reports.", icon: Wallet },
  { title: "Monthly financial statements", body: "P&L, balance sheet and cash flow, with notes.", icon: FileText },
  { title: "Accruals & adjustments", body: "Accrual-basis books that investors and auditors expect.", icon: Clock },
  { title: "Catch-up & clean-up", body: "Behind by months or years? We bring it current.", icon: RotateCcw },
];

export const processSteps: Step[] = [
  { number: "01", title: "Connect", body: "We connect your bank, card, payroll and billing tools." },
  { number: "02", title: "Clean up", body: "We fix historical books so you start from accurate numbers." },
  { number: "03", title: "Close monthly", body: "Reconciled books and statements, on a fixed schedule." },
  { number: "04", title: "Review together", body: "A short call to walk through what changed and what’s next." },
];

export const deliverables = [
  "Profit & loss, with month-over-month comparison",
  "Balance sheet",
  "Cash flow statement",
  "KPI summary: burn, margin, runway",
  "Close notes and open questions",
];

export type ReportRow = { label: string; sep: string; oct: string; total?: boolean; indent?: boolean };
export type Report = { id: string; tab: string; title: string; note: string; rows: ReportRow[] };

export const reports: Report[] = [
  {
    id: "pl",
    tab: "P&L",
    title: "Profit & loss",
    note: "Revenue up 12.4% on two new enterprise contracts; software costs rose with annual renewals.",
    rows: [
      { label: "Revenue", sep: "$429,100", oct: "$482,300" },
      { label: "Cost of revenue", sep: "($140,200)", oct: "($153,400)" },
      { label: "Gross profit", sep: "$288,900", oct: "$328,900", total: true },
      { label: "Payroll", sep: "($162,000)", oct: "($166,500)", indent: true },
      { label: "Software & tools", sep: "($24,800)", oct: "($31,200)", indent: true },
      { label: "Other operating", sep: "($33,900)", oct: "($35,100)", indent: true },
      { label: "Net income", sep: "$68,200", oct: "$96,100", total: true },
    ],
  },
  {
    id: "bs",
    tab: "Balance sheet",
    title: "Balance sheet",
    note: "Cash grew with stronger collections; deferred revenue rose with annual prepayments.",
    rows: [
      { label: "Cash", sep: "$1,151,000", oct: "$1,240,580" },
      { label: "Accounts receivable", sep: "$212,400", oct: "$198,700" },
      { label: "Total assets", sep: "$1,402,900", oct: "$1,486,300", total: true },
      { label: "Accounts payable", sep: "$84,300", oct: "$79,900" },
      { label: "Deferred revenue", sep: "$1,040,000", oct: "$1,120,000" },
      { label: "Total liabilities", sep: "$1,124,300", oct: "$1,199,900", total: true },
    ],
  },
  {
    id: "cf",
    tab: "Cash flow",
    title: "Cash flow",
    note: "Positive operating cash flow for the third month in a row.",
    rows: [
      { label: "Net income", sep: "$68,200", oct: "$96,100" },
      { label: "Change in receivables", sep: "($18,300)", oct: "$13,700" },
      { label: "Change in deferred revenue", sep: "$42,000", oct: "$80,000" },
      { label: "Operating cash flow", sep: "$91,900", oct: "$189,800", total: true },
      { label: "Capital expenditure", sep: "($6,400)", oct: "($4,200)" },
      { label: "Net change in cash", sep: "$85,500", oct: "$89,580", total: true },
    ],
  },
];

export const audiencesShort = [
  { title: "Startups", body: "Investor-ready books from your first raise through Series C.", cta: "For startups →" },
  { title: "Growing businesses", body: "Multi-entity and multi-state books, consolidated every month.", cta: "For growing teams →" },
  { title: "Services & Agencies", body: "Project and client profitability you can see, not guess.", cta: "For agencies →" },
];

export const bookkeepingFaqs: FaqItem[] = [
  { question: "How fast is the monthly close?", answer: "Most clients receive reconciled books and statements within 10 days of month-end. [Confirm SLA with FixIT.]" },
  { question: "Can you fix books that are months behind?", answer: "Yes. Catch-up and clean-up work happens during onboarding, before your first monthly close." },
  { question: "Which software do you use?", answer: "We work in your QuickBooks, Xero or NetSuite account, so you always own your data." },
  { question: "Do I get a dedicated accountant?", answer: "Yes. You’ll have a named accountant who knows your business, backed by a reviewer." },
  { question: "What do you need from me each month?", answer: "Usually just answers to a few questions and the occasional receipt, all requested in one place." },
];
