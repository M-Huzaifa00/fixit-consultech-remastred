import { ConsultationForm } from "@/components/sections/consultation/ConsultationForm";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = pageMetadata({
  title: "Book a Free Consultation",
  description:
    "Book a free 30-minute consultation with a FixIT finance expert. Tell us about your business, pick a time, and get a tailored plan with no obligation.",
  path: routes.consultation,
});

export default function ConsultationPage() {
  return (
    <main>
      <ConsultationForm />
    </main>
  );
}
