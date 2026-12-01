import asadKhan from "@/public/images/team/asad-khan.jpg";
import azfar from "@/public/images/team/azfar.jpg";
import saad from "@/public/images/team/saad.jpg";
import waqas from "@/public/images/team/waqas.jpg";
import type { Person } from "@/types";

export const leadership: Person[] = [
  {
    name: "Asad Khan",
    initials: "AK",
    role: "CEO & Founder",
    bio: "Founded FixIT Consul-Tech and leads the firm, its strategy and key client relationships.",
    photo: asadKhan,
    photoAlt: "Asad Khan, CEO & Founder, FixIT Consul-Tech",
  },
  {
    name: "Azfar",
    initials: "A",
    role: "Chief Operating Officer",
    bio: "Runs day-to-day operations, so every engagement is delivered on time and to standard.",
    photo: azfar,
    photoAlt: "Azfar, COO, FixIT Consul-Tech",
  },
  {
    name: "Waqas",
    initials: "W",
    role: "Head of Accounting & Finance",
    bio: "Leads the accounting and finance team behind every client’s close, reporting and tax.",
    photo: waqas,
    photoAlt: "Waqas, Head of Accounting & Finance, FixIT Consul-Tech",
  },
  {
    name: "Saad",
    initials: "S",
    role: "Corporate Controller",
    bio: "Owns controls, reconciliations and investor-ready reporting for growing businesses.",
    photo: saad,
    photoAlt: "Saad, Corporate Controller, FixIT Consul-Tech",
  },
];

export const [ceo, coo, headOfAccounting] = leadership;
