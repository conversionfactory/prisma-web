import type { Metadata } from "next";
import { closer, faqs, hero, migrate, security } from "@/components/hipaa/content";
import { HipaaHero } from "@/components/hipaa/hero";
import { HipaaPlan } from "@/components/hipaa/plan";
import { HipaaFooter, HipaaResponsibilities } from "@/components/hipaa/sections";
import { HipaaSteps } from "@/components/hipaa/steps";
import { HipaaMigrateVisual } from "@/components/hipaa/visuals";
import { ProductNarrative } from "@/components/product/product-narrative";
import { CtaBurst } from "@/components/sections/cta-burst";
import { Faq } from "@/components/sections/faq";
import { IconCards } from "@/components/use-case/segment/sections";

// HIPAA ad landing page. Copy is the Notion card "HIPAA Ad Landing Page - Copy"
// (V1), verbatim, in components/hipaa/content.tsx.
//
// Hero, plan and steps are the options André picked from the 2026-12-17
// exploration (C, B, B). The rest reuses site sections: the segment icon-card
// grid, the /orm narrative, the FAQ accordion and CtaBurst.
//
// No site navigation or site footer (see components/hide-on-routes.tsx), and
// kept out of search: it's a paid-traffic destination.
export const metadata: Metadata = {
  title: "HIPAA Compliant Postgres With a Signed BAA",
  description: hero.subheadline,
  robots: { index: false, follow: false },
};

export default function HipaaPage() {
  return (
    <>
      <HipaaHero />
      <HipaaPlan />
      <HipaaSteps />
      <IconCards
        headline={security.headline}
        intro={[security.intro]}
        items={[...security.items]}
        columns="three"
      />
      <HipaaResponsibilities />
      <ProductNarrative
        headline={migrate.headline}
        paragraphs={[migrate.lede]}
        points={migrate.points}
        centerText
        illustration={<HipaaMigrateVisual />}
      />
      <Faq heading="FAQ" items={faqs} />
      <CtaBurst
        headline={closer.headline}
        headlineMaxWidth="max-w-[24ch]"
        body={closer.body}
        bodyMaxWidth="max-w-[62ch]"
        checks={[]}
        primaryCta={closer.primaryCta}
        secondaryCta={closer.secondaryCta}
      />
      <HipaaFooter />
    </>
  );
}
