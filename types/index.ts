import type { LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";

export type NavLink = {
  label: string;
  href: string;
};

export type MenuItem = {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export type Stage = {
  name: string;
  description: string;
  href: string;
};

export type FooterGroup = {
  title: string;
  links: NavLink[];
};

export type Office = {
  /** Full label, e.g. "Islamabad, PK". */
  label: string;
  /** City as shown on the About page, e.g. "Islamabad". */
  city: string;
  /** Short name for chips and links, e.g. "Islamabad". */
  shortCity: string;
  country: string;
  timezone: string;
  href: string;
};

/** Status colours used by chips, badges and checklist rows. */
export type Tone = "pos" | "info" | "warn";

export type PhotoScene =
  | "office"
  | "meeting"
  | "desk"
  | "tech"
  | "clinic"
  | "property"
  | "health"
  | "portrait"
  | "architecture"
  | "team";

export type Person = {
  name: string;
  initials: string;
  role: string;
  bio: string;
  photo: StaticImageData;
  /** Short alt text describing the person. */
  photoAlt: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type IconCard = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export type Step = {
  number: string;
  title: string;
  body: string;
};

export type Testimonial = {
  initials: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  highlight?: boolean;
};

export type Article = {
  slug: string;
  href: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  /** Background + accent of the illustrated cover. */
  cover: "indigo" | "amber" | "emerald" | "slate";
};

export type ComparisonCell = {
  text: string;
  mark: "yes" | "no" | "none";
};

export type ComparisonRow = {
  label: string;
  cells: [ComparisonCell, ComparisonCell, ComparisonCell, ComparisonCell];
};

export type PricingTier = {
  name: string;
  tag: string;
  audience: string;
  icon: LucideIcon;
  cta: string;
  includes: string[];
  featured?: boolean;
};
