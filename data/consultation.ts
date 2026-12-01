export const companySizes = ["1–10", "11–50", "51–200", "201–500", "500+"];
export const revenueBands = ["<$100K", "$100K–$500K", "$500K–$1M", "$1M–$5M", "$5M+"];
export const serviceOptions = ["Bookkeeping", "CFO & Advisory", "Tax filing", "Systems setup", "Clean-up / catch-up", "Not sure yet"];

export const timeSlots = ["9:00 AM", "9:30 AM", "10:30 AM", "11:00 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

/** Months the scheduler can show, with the last bookable day in each. */
export const bookingMonths = [
  { year: 2026, month: 11, firstDay: 1, lastDay: 23 }, // December 2026 (holidays after the 23rd)
  { year: 2027, month: 0, firstDay: 5, lastDay: 29 }, // January 2027
];

export const nextSteps = [
  { title: "Tell us about your business", body: "Two quick steps, about a minute." },
  { title: "Pick a time that suits you", body: "A 30-minute video call with a finance expert." },
  { title: "Get a tailored plan", body: "Scope, timeline and pricing, with no obligation." },
];
