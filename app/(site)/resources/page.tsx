import { ArticleBrowser } from "@/components/sections/inner/ArticleBrowser";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { NewsletterForm } from "@/components/sections/layout/NewsletterForm";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = pageMetadata({
  title: "Resources & Blog",
  description:
    "Guides, checklists and playbooks on bookkeeping, tax, cash runway and SaaS finance from FixIT Consul-Tech’s 250+ finance experts.",
  path: routes.resources,
});

export default function ResourcesPage() {
  return (
    <div className="text-ink">
      <ArticleBrowser />
      <section aria-label="Newsletter" className="pb-[clamp(4rem,9vw,7rem)]">
        <Container>
          <NewsletterForm variant="light" />
        </Container>
      </section>
      <CtaBand />
    </div>
  );
}
