import { Check, Lock, MessageSquare, Users } from "lucide-react";
import type { IconCard } from "@/types";

export const aboutStats = [
  { value: "1,000+", label: "businesses served" },
  { value: "250+", label: "finance experts" },
  { value: "2016", label: "operating since" },
  { value: "4", label: "offices in 3 countries" },
];

export const story: Array<{ year: string; title: string; body: string; major: boolean }> = [
  { year: "2016", title: "FixIT Consul-Tech is founded", body: "[What the first team set out to do.]", major: true },
  { year: "[Year]", title: "[Milestone: first international office]", body: "[One line of context.]", major: false },
  { year: "[Year]", title: "[Milestone: CFO & Advisory practice launched]", body: "[One line of context.]", major: false },
  {
    year: "Today",
    title: "1,000+ businesses, 250+ experts, 4 offices",
    body: "Serving startups and growing businesses across the U.S. and North America.",
    major: true,
  },
];

export const values: IconCard[] = [
  { title: "Accuracy first", body: "Numbers you can put in front of a board, an investor or an auditor.", icon: Check },
  { title: "Plain English", body: "We explain what changed and why it matters, without jargon.", icon: MessageSquare },
  { title: "Secure by default", body: "NDAs, role-based access and encrypted data on every engagement.", icon: Lock },
  { title: "Partners, not vendors", body: "We plan ahead with you, not just report what already happened.", icon: Users },
];

export const teamPhotos = [
  { label: "[Team photo: office, candid]", tall: true },
  { label: "[Team photo]", tall: false },
  { label: "[Team photo]", tall: false },
  { label: "[Team photo: working session]", tall: true },
  { label: "[Team photo]", tall: false },
  { label: "[Team photo]", tall: false },
];
