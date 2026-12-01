import { Check, FileText } from "lucide-react";
import Image from "next/image";
import { cashFlowBars, dashboardKpis, expertPoints, visibilityPoints } from "@/data/home";
import { headOfAccounting } from "@/data/team";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const subheading = "m-0 font-display text-feature font-semibold leading-115 tracking-heading text-gray-900";

function ChatCard() {
  return (
    <div className="relative -mt-12 overflow-hidden rounded-18 border border-gray-200 bg-white shadow-chat md:absolute md:bottom-0 md:left-4 md:mt-0 md:w-85 lg:-left-10">
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-3.5 py-3">
        <Image
          src={headOfAccounting.photo}
          alt="Your dedicated accountant"
          width={36}
          height={36}
          className="size-9 flex-none rounded-full object-cover object-[50%_16%] shadow-ring-sky"
        />
        <div>
          <div className="text-14 font-semibold">{headOfAccounting.name} · Your dedicated accountant</div>
          <div className="inline-flex flex-wrap items-center gap-1.5 text-12 text-gray-500">
            {headOfAccounting.role}
            <span aria-hidden="true" className="size-0.75 rounded-full bg-gray-400" />
            <span className="inline-flex items-center gap-1.5 text-pos-700">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pos" />
              Online
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 p-3.5 text-13 leading-150">
        <p className="m-0 max-w-[82%] self-end rounded-[14px_14px_4px_14px] bg-brand px-3 py-2.25 text-white">
          Can we see burn by department before Thursday’s board call?
        </p>
        <p className="m-0 max-w-[82%] self-start rounded-[14px_14px_14px_4px] bg-gray-100 px-3 py-2.25 text-gray-900">
          Yes. I’ve added a department view to your October pack. Uploading now.
        </p>
        <div className="flex items-center gap-2.5 rounded-12 border border-gray-200 px-2.5 py-2">
          <span aria-hidden="true" className="inline-flex size-7 flex-none items-center justify-center rounded-8 bg-sky-50 text-brand">
            <FileText size={14} strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <div className="text-12 font-semibold">October_Board_Pack.pdf</div>
            <div className="text-11 text-gray-500">2.4 MB · Shared just now</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveDashboard() {
  return (
    <div className="flex min-w-0 flex-[1.15_1_480px] flex-col gap-3.5 rounded-28 border border-gray-200 bg-gray-50 p-[clamp(1rem,2.5vw,1.75rem)]">
      <div className="grid grid-cols-2 gap-3">
        {dashboardKpis.map((kpi) => (
          <div key={kpi.label} className="rounded-14 border border-gray-200 bg-white px-4 py-3.5">
            <div className="text-12 text-gray-500">{kpi.label}</div>
            <div className="mt-0.5 font-display text-24 font-semibold tabular-nums">{kpi.value}</div>
            <div className={cn("text-12 font-semibold", kpi.tone === "pos" ? "text-pos-700" : "text-brand-700")}>{kpi.delta}</div>
          </div>
        ))}
      </div>
      <div className="rounded-14 border border-gray-200 bg-white p-4">
        <div className="flex justify-between text-13">
          <span className="font-semibold">Cash flow</span>
          <span className="inline-flex gap-3 text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 rounded-2 bg-brand" />
              In
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 rounded-2 bg-gray-300" />
              Out
            </span>
          </span>
        </div>
        <svg
          viewBox="0 0 400 120"
          className="mt-3 block h-auto w-full"
          role="img"
          aria-label="Cash flow chart: monthly cash in exceeds cash out in recent months"
        >
          <line x1="0" y1="119.5" x2="400" y2="119.5" className="stroke-gray-200" />
          {cashFlowBars.map((bar, i) => (
            <g key={bar.x}>
              <rect
                x={bar.x}
                y={bar.inY}
                width="18"
                height={120 - bar.inY}
                rx="4"
                className={i === cashFlowBars.length - 1 ? "fill-pos" : "fill-brand"}
              />
              <rect x={bar.x + 22} y={bar.outY} width="18" height={120 - bar.outY} rx="4" className="fill-gray-300" />
            </g>
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-2.5 rounded-12 border border-gray-200 bg-white px-3.5 py-3 text-13 text-gray-700">
        <Check aria-hidden="true" size={16} strokeWidth={2.4} className="flex-none text-pos" />
        <span>
          <strong>Payroll processed</strong> · Nov 15 · 42 employees
        </span>
      </div>
    </div>
  );
}

export function ExpertsAccess() {
  return (
    <section aria-labelledby="experts-access-heading" className="bg-white">
      <Container className="flex flex-col gap-[clamp(4rem,8vw,7rem)] py-section">
        <div className="flex max-w-180 flex-col gap-4">
          <Eyebrow as="div">03 · Your team, in your pocket</Eyebrow>
          <h2
            id="experts-access-heading"
            className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy"
          >
            Real experts. Real numbers. Always within reach.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-[clamp(2.5rem,6vw,5.5rem)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <h3 className={subheading}>Talk to a real expert, not a ticket queue.</h3>
            <p className="m-0 text-17 leading-160 text-gray-600">
              Your dedicated accountant knows your business, your tools and your deadlines. Ask a question, share a file, get an
              answer from a person.
            </p>
            <CheckList items={expertPoints} className="gap-3 text-16 text-gray-700" />
          </div>
          <div className="relative min-w-0 flex-[1.15_1_480px] md:pb-10">
            <PhotoSlot
              scene="office"
              ratio="aspect-[5/4]"
              className="rounded-24"
              label="FixIT accountant on a video call with a client, notes and laptop on desk"
            />
            <ChatCard />
          </div>
        </div>

        <div className="flex flex-row-reverse flex-wrap items-center gap-[clamp(2.5rem,6vw,5.5rem)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <h3 className={subheading}>Real-time visibility into your numbers.</h3>
            <p className="m-0 text-17 leading-160 text-gray-600">
              Revenue, margin, burn and runway in one live view. No more waiting for month-end to know where you stand.
            </p>
            <CheckList items={visibilityPoints} iconClassName="text-pos" strokeWidth={2.2} className="gap-3 text-16 text-gray-700" />
            <ArrowLink href={routes.consultation} className="text-brand">
              See a live demo on your call
            </ArrowLink>
          </div>
          <LiveDashboard />
        </div>
      </Container>
    </section>
  );
}
