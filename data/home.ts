import {
  BookOpen,
  Calendar,
  ChartLine,
  Clock,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { routes } from "@/lib/routes";
import type { ComparisonRow, FaqItem, IconCard, PhotoScene, PricingTier, Step, Testimonial, Tone } from "@/types";

/* ---------------------------------------------------------------- Hero */

export const heroHeadlines = {
  handled: ["Your books, taxes and CFO. ", "Handled."],
  oneTeam: ["One team for all your ", "accounting needs."],
  question: ["If you’re buried in bookkeeping, ", "who’s running the company?"],
} as const;

export const hero = {
  rating: "Rated 5 stars on Capterra & GetApp",
  headline: heroHeadlines.handled,
  body: "Bookkeeping, tax, and CFO advisory from 250+ finance experts, powered by modern cloud tools. Trusted by 1,000+ businesses across North America.",
  primaryCta: { label: "Book a free consultation", href: routes.consultation },
  videoCta: "Watch how we work",
  avatars: [
    { label: "CPA", tone: "bg-avatar-cpa" },
    { label: "CFO", tone: "bg-avatar-cfo" },
    { label: "TAX", tone: "bg-avatar-tax" },
  ],
  trustTitle: "Real finance experts",
  trustBody: "on your account, not a bot",
  promises: ["No long-term contracts", "Dedicated accountant", "Bank-level security"],
};

export const heroDashboard = {
  url: "Your finance dashboard",
  period: "October 2026",
  status: "Live · synced 2 min ago",
  kpis: [
    { label: "Revenue", value: 482.3, format: "k" as const, delta: "▲ 12.4%" },
    { label: "Net income", value: 96.1, format: "k" as const, delta: "▲ 8.9%" },
    { label: "Cash", value: 1.24, format: "m" as const, delta: "18 mo runway", highlight: true },
  ],
  months: ["Nov", "Jan", "Mar", "May", "Jul", "Sep", "Oct"],
  close: ["Bank & card reconciled", "Accruals booked", "Payroll journal posted", "Statements delivered"],
  upcoming: [
    { date: "JAN 15", label: "Q4 estimated tax" },
    { date: "NOV 12", label: "Board pack ready" },
    { date: "NOV 15", label: "Payroll run" },
  ],
  teamMessage: "October is closed. Want a walkthrough of the margin change?",
  taxFiled: { title: "Q3 estimated tax filed", body: "Federal + state · on time" },
  runway: "18 months",
};

/* ---------------------------------------------------------------- Logos */

export const clientLogos = ["Cast AI", "Healthicity", "NeurotechWhite", "Ruya", "GraduationSource", "Gander Boys & Girls"];

/* ---------------------------------------------------------------- Stats */

export const stats = {
  badge: "FixIT in numbers",
  title: "Trusted since 2016. Built to scale with you.",
  body: "A global team of finance experts behind every set of books we close.",
  cta: { label: "Meet the team", href: routes.about },
  tiles: [
    { from: 0, to: 1000, suffix: "+", thousands: true, label: "businesses served across North America" },
    { from: 0, to: 250, suffix: "+", label: "accountants, tax specialists and CFOs" },
    { from: 1990, to: 2016, suffix: "", label: "operating since, through every tax season" },
    { from: 1, to: 4, suffix: "", label: "global offices in 3 countries" },
  ],
};

/* ---------------------------------------------------------------- Problem */

export const problemQuestions: Array<{
  number: string;
  text: string;
  where: string;
  chip: string;
  tone: Extract<Tone, "pos" | "info">;
  icon: IconCard["icon"];
}> = [
  { number: "01", text: "How many months of runway do we really have?", where: "Monthly runway card", chip: "Runway · 18 mo", tone: "pos", icon: Clock },
  { number: "02", text: "Are we ready for due diligence?", where: "Investor-ready statements", chip: "Data room · 6/8", tone: "info", icon: ShieldCheck },
  { number: "03", text: "Why doesn’t our P&L match the bank?", where: "Monthly reconciliation", chip: "Unreconciled · 0", tone: "pos", icon: BookOpen },
  { number: "04", text: "What do we owe in taxes this quarter?", where: "Your tax calendar", chip: "Q4 due Jan 15", tone: "info", icon: Calendar },
];

/* ---------------------------------------------------------------- Services bento */

export const reconciliations: Array<{ name: string; status: string; tone: Extract<Tone, "pos" | "warn"> }> = [
  { name: "Operating account ••4821", status: "Reconciled", tone: "pos" },
  { name: "Corporate card ••1009", status: "Reconciled", tone: "pos" },
  { name: "Payment processor payouts", status: "3 to review", tone: "warn" },
];

export const taxCalendar = [
  { quarter: "Q1", date: "Apr 15", status: "Filed", done: true },
  { quarter: "Q2", date: "Jun 15", status: "Filed", done: true },
  { quarter: "Q3", date: "Sep 15", status: "Filed", done: true },
  { quarter: "Q4", date: "Jan 15", status: "Scheduled", done: false },
];

export const connectedSystems = [
  { mono: "QB", name: "QuickBooks" },
  { mono: "X", name: "Xero" },
  { mono: "NS", name: "NetSuite" },
];

/* ---------------------------------------------------------------- How it works */

export const howSteps: Step[] = [
  { number: "1", title: "Free consultation", body: "We learn your business, your tools and what’s keeping you up at night." },
  { number: "2", title: "Onboarding & clean-up", body: "We connect your tools and fix past books so you start from clean numbers." },
  { number: "3", title: "Monthly close", body: "Reconciled books and reports, on time, every month." },
  { number: "4", title: "Insights & advisory", body: "Forecasts, tax planning and board-ready reporting when you need them." },
];

/* ---------------------------------------------------------------- Real experts */

export const expertPoints = [
  "One named accountant who knows your books",
  "Document requests in one place, not lost in email",
  "A CFO in the loop when the question turns strategic",
];

export const visibilityPoints = [
  "Dashboards built on reconciled books",
  "Runway alerts before they become problems",
  "Board-ready exports in one click",
];

export const dashboardKpis: Array<{ label: string; value: string; delta: string; tone: "pos" | "brand" }> = [
  { label: "Revenue (MTD)", value: "$482.3K", delta: "+12.4% vs Sep", tone: "pos" },
  { label: "Gross margin", value: "68.2%", delta: "+1.8 pts", tone: "pos" },
  { label: "Net burn", value: "$212K", delta: "−6.1% vs Sep", tone: "pos" },
  { label: "Runway", value: "18 mo", delta: "Above target", tone: "brand" },
];

/** Monthly cash in / out bars (SVG y and height, 120px tall chart). */
export const cashFlowBars = [
  { x: 8, inY: 60, outY: 50 },
  { x: 74, inY: 54, outY: 52 },
  { x: 140, inY: 46, outY: 50 },
  { x: 206, inY: 38, outY: 48 },
  { x: 272, inY: 30, outY: 46 },
  { x: 338, inY: 20, outY: 44 },
];

/* ---------------------------------------------------------------- Who we work with */

export const audiences = {
  startups: {
    eyebrow: "Pre-seed → Series C",
    title: "Startups",
    badge: "Series A data room ready",
    photo: "Startup founders at a standing team meeting in a bright loft office",
    points: ["Investor-ready financials from day one", "Burn, runway and board reporting monthly", "Due diligence prep before your next round"],
  },
  growing: {
    eyebrow: "Multi-entity, multi-state",
    title: "Growing businesses",
    badge: "Consolidated · 3 entities · 6 states",
    photo: "Operations director in a glass-walled meeting room, city view behind",
    points: ["Consolidated reporting across entities", "Multi-state tax and payroll compliance", "Systems that scale, like a move to NetSuite"],
  },
  agencies: {
    eyebrow: "Consultants, creative firms",
    title: "Services & Agencies",
    photo: "Agency team reviewing project budgets on a shared screen",
    points: ["Project and client profitability", "Clean revenue tracking on retainers", "Payroll and contractor payments handled"],
    margins: [
      { client: "Client A", width: "60%", value: "48%", tone: "bg-brand" },
      { client: "Client B", width: "42%", value: "35%", tone: "bg-sky-600" },
      { client: "Client C", width: "26%", value: "21%", tone: "bg-sky-300" },
    ],
  },
};

/* ---------------------------------------------------------------- Industries */

export type IndustryTab = {
  id: string;
  label: string;
  scene: PhotoScene;
  photo: string;
  title: string;
  pains: string[];
  metricLabel: string;
  metricValue: string;
  metricDelta: string;
  bars: number[];
  rows: Array<{ key: string; value: string }>;
};

export const industryTabs: IndustryTab[] = [
  {
    id: "saas",
    label: "SaaS & Tech",
    scene: "tech",
    photo: "Product and finance leads in a modern tech workspace, dashboards on screen",
    title: "Revenue recognition that holds up to investor scrutiny.",
    pains: ["Deferred revenue schedules and clean revenue recognition", "MRR, ARR, churn and burn reported the same way every month", "R&D tax credit support and board-ready metrics"],
    metricLabel: "ARR · sample dashboard",
    metricValue: "$4.82M",
    metricDelta: "+38% YoY",
    bars: [34, 38, 41, 44, 47, 52, 56, 60, 66, 72, 80, 92],
    rows: [
      { key: "MRR", value: "$401.7K" },
      { key: "Deferred revenue", value: "$1.12M" },
    ],
  },
  {
    id: "cpa",
    label: "CPA Firms",
    scene: "office",
    photo: "Accountants at work in a professional CPA office during busy season",
    title: "White-label capacity for busy season, without new hires.",
    pains: ["Overflow bookkeeping and tax prep under your firm’s name", "Trained on your workflows, templates and review process", "Scale up for busy season, scale down after"],
    metricLabel: "Returns in progress · sample",
    metricValue: "128",
    metricDelta: "On schedule",
    bars: [20, 26, 40, 62, 84, 96, 70, 44, 30, 28, 52, 74],
    rows: [
      { key: "Ready for partner review", value: "46" },
      { key: "Filed this season", value: "212" },
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    scene: "property",
    photo: "Commercial property exterior with a real estate professional on site",
    title: "Property-level books, clean at every closing.",
    pains: ["Entity and property-level P&L for every asset", "Rent rolls and CAM reconciliations tracked monthly", "Investor and lender reporting on schedule"],
    metricLabel: "Portfolio NOI (YTD) · sample",
    metricValue: "$2.36M",
    metricDelta: "+9.2%",
    bars: [50, 52, 51, 55, 58, 57, 60, 63, 62, 66, 70, 74],
    rows: [
      { key: "Properties", value: "14" },
      { key: "Occupancy", value: "94.2%" },
    ],
  },
  {
    id: "veterinary",
    label: "Veterinary",
    scene: "clinic",
    photo: "Front desk of a modern veterinary clinic, practice manager with tablet",
    title: "Know which clinic and service drives profit.",
    pains: ["Multi-location consolidation for practice groups", "Inventory and pharmacy costs reconciled monthly", "Payroll and production-based pay handled"],
    metricLabel: "Revenue per clinic (Oct) · sample",
    metricValue: "$318K",
    metricDelta: "+6.4%",
    bars: [60, 58, 62, 64, 61, 66, 68, 65, 70, 72, 71, 76],
    rows: [
      { key: "Clinics", value: "3" },
      { key: "Gross margin", value: "61%" },
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    scene: "health",
    photo: "Practice administrator reviewing billing in a bright healthcare office",
    title: "Books that keep up with payers, providers and audits.",
    pains: ["Payer reimbursements and A/R reconciled to deposits", "Provider compensation and multi-entity structures", "Audit-ready records with strict access controls"],
    metricLabel: "Days in A/R · sample",
    metricValue: "31",
    metricDelta: "−4 days",
    bars: [80, 76, 74, 70, 68, 66, 62, 60, 56, 54, 50, 46],
    rows: [
      { key: "Collections rate", value: "96.8%" },
      { key: "Net revenue (Oct)", value: "$1.04M" },
    ],
  },
];

/* ---------------------------------------------------------------- Integrations */

export const integrationNodes = [
  { name: "QuickBooks", mono: "QB", status: "Connected", x: 28.8, y: 20.9, kind: "ledger" as const },
  { name: "Xero", mono: "X", status: "Connected", x: 71.2, y: 20.9, kind: "ledger" as const },
  { name: "NetSuite", mono: "NS", status: "Connected", x: 84.2, y: 61.1, kind: "ledger" as const },
  { name: "Expense tools", mono: "EX", status: "Synced", x: 50, y: 86, kind: "ops" as const },
  { name: "Payroll platforms", mono: "PY", status: "Synced", x: 15.8, y: 61.1, kind: "ops" as const },
];

/* ---------------------------------------------------------------- Comparison */

const yes = (text: string) => ({ text, mark: "yes" as const });
const no = (text: string) => ({ text, mark: "no" as const });
const plain = (text: string) => ({ text, mark: "none" as const });

export const comparisonColumns = ["DIY / Spreadsheets", "Local CPA", "In-house hire"];

export const comparisonRows: ComparisonRow[] = [
  { label: "Monthly close speed", cells: [yes("Within 10 days"), no("When you find time"), plain("Quarterly or year-end"), plain("Depends on one person")] },
  { label: "Dedicated team", cells: [yes("Named accountant + CFO access"), no("Just you"), plain("Shared across many clients"), yes("One hire, one skill set")] },
  { label: "Bookkeeping + Tax + CFO in one", cells: [yes("One team, one plan"), no("No"), plain("Tax, rarely bookkeeping"), no("Needs several hires")] },
  { label: "Cloud tools setup", cells: [yes("QuickBooks, Xero, NetSuite"), no("Do it yourself"), plain("Varies"), plain("Varies")] },
  { label: "Real-time reporting", cells: [yes("Live dashboards"), no("Manual spreadsheets"), no("Annual statements"), plain("If someone builds it")] },
  { label: "Cost vs. full-time hire", cells: [yes("Fraction of a full-time hire"), plain("Your time"), plain("Hourly billing"), no("Salary + benefits")] },
  { label: "Scales with you", cells: [yes("Add services as you grow"), no("Breaks as you grow"), plain("Limited"), no("Hire again")] },
];

/* ---------------------------------------------------------------- Security */

export const securityItems: Array<IconCard & { credentials?: boolean }> = [
  { icon: Zap, title: "Tech-enabled", body: "Cloud-native workflows on QuickBooks, Xero and NetSuite, with automation where it saves you time." },
  { icon: Lock, title: "Security you can trust", body: "Encrypted data, role-based access controls and NDAs for every team member.", credentials: true },
  { icon: Layers, title: "Built to scale with you", body: "Add tax, CFO support or new entities without switching providers." },
  { icon: Globe, title: "Global team, local expertise", body: "250+ experts across four offices, serving businesses across the U.S. and North America." },
];

/* ---------------------------------------------------------------- Customers */

export const caseStudy = {
  tag: "Case study · NetSuite implementation",
  title: "How GraduationSource got reporting it can trust.",
  photo: "GraduationSource operations team reviewing NetSuite reports (client photo, with permission)",
  steps: [
    { label: "Problem", tone: "text-gray-500", body: "Books needed a clean-up, and reporting wasn’t accurate enough to run the business on." },
    { label: "What we did", tone: "text-brand-700", body: "Implemented NetSuite and cleaned up the historical financials." },
    { label: "Result", tone: "text-pos-700", body: "More accurate reporting." },
  ],
  metrics: [
    { value: "[__]%", label: "[Confirmed result metric]" },
    { value: "[__] days", label: "[Confirmed result metric]" },
  ],
};

export const testimonials: Testimonial[] = [
  {
    initials: "KA",
    name: "Kristoff Albanese",
    role: "Director of Operations",
    company: "GraduationSource",
    quote: "“[Approved quote: the NetSuite implementation and financial clean-up, and how it improved reporting accuracy.]”",
  },
  {
    initials: "BP",
    name: "Brenda Paul",
    role: "Executive Director",
    company: "Gander Boys & Girls",
    quote: "“[Approved quote: audit support from Asad Khan and the FixIT team.]”",
    highlight: true,
  },
  {
    initials: "OL",
    name: "Olena Lisiana",
    role: "Director of Finance",
    company: "Cast AI",
    quote: "“[Approved quote: professionalism and communication, and why she recommends FixIT for SaaS businesses.]”",
  },
];

/* ---------------------------------------------------------------- Pricing preview */

export const pricingTiers: PricingTier[] = [
  {
    name: "Essentials",
    tag: "Get started",
    audience: "For early-stage teams that need clean books.",
    icon: BookOpen,
    cta: "Book a consultation",
    includes: ["Monthly bookkeeping & reconciliation", "Monthly financial statements", "Dedicated accountant"],
  },
  {
    name: "Growth",
    tag: "Recommended",
    audience: "For funded startups and growing businesses.",
    icon: TrendingUp,
    cta: "Book a free consultation",
    includes: ["Everything in Essentials", "Tax preparation & filing", "Real-time dashboard & KPIs"],
    featured: true,
  },
  {
    name: "CFO Suite",
    tag: "Strategic finance",
    audience: "For teams preparing for a raise or a board.",
    icon: ChartLine,
    cta: "Book a consultation",
    includes: ["Everything in Growth", "Forecasting & budgeting", "Board & investor reporting"],
  },
];

export const everyPlanIncludes = ["Dedicated accountant", "No long-term contracts", "Bank-level security", "Change plans anytime"];

/* ---------------------------------------------------------------- Resources */

export const featuredResources: Array<{ tag: string; time: string; title: string; scene: PhotoScene; photo: string; href: string }> = [
  { tag: "Tax", time: "6 min read", title: "Startup tax deadlines checklist", scene: "desk", photo: "Founder checking a tax calendar on a laptop at a home-office desk", href: routes.seriesA },
  { tag: "Fundraising", time: "9 min read", title: "Preparing your books for Series A", scene: "meeting", photo: "CFO and founder preparing a data room in a meeting room", href: routes.seriesA },
  { tag: "CFO", time: "7 min read", title: "Cash runway: how to calculate it, and extend it", scene: "office", photo: "Finance manager reviewing a cash-flow forecast with a colleague", href: routes.seriesA },
];

/* ---------------------------------------------------------------- FAQ */

export const homeFaqs: FaqItem[] = [
  { question: "How does onboarding work?", answer: "It starts with a free consultation. We review your books and tools, connect your accounts, clean up any history that needs it, then run your first monthly close." },
  { question: "Do you work with my existing CPA?", answer: "Yes. We can work alongside your CPA, or handle tax preparation and filing for you. We also provide white-label support to CPA firms." },
  { question: "Is my data secure with an offshore team?", answer: "Every team member works under NDA, access to your data is role-based, and data is encrypted. [List certifications FixIT holds.]" },
  { question: "Do you handle catch-up or clean-up bookkeeping?", answer: "Yes. Clean-ups are part of onboarding for many clients, whether you’re a few months or a few years behind." },
  { question: "What software do you support?", answer: "QuickBooks, Xero and NetSuite, plus the payroll and expense platforms that connect to them." },
  { question: "Are there long-term contracts?", answer: "No. Plans are monthly, and you can change tiers as your needs change." },
  { question: "Which states do you file in?", answer: "[Confirm with FixIT: list of states, or all 50.]" },
];
