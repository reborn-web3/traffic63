import { CTASection } from "./CTASection";
import { TwoSteps } from "./TwoSteps";
import { Tariffs } from "./Tariffs";
import { SnakeDivider } from "./SnakeDivider";
import { serviceJsonLd } from "@/lib/jsonld";
import type { LandingData } from "@/lib/landing";
import { GROWTH_PRICES, PRICES } from "@/lib/offer";
import { CrossLinks, type CrossLink } from "./CrossLinks";
import { Faq } from "./Faq";
import { Included } from "./Included";
import { JsonLd } from "@/components/ui/JsonLd";
import { LandingVisual } from "./LandingVisual";
import { PageHero, type Crumb } from "./PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { Pain } from "./Pain";
import { Works } from "./Works";

/**
 * Template for service and niche pages. Block order follows the visitor's
 * questions: what is it → that's my pain → what exactly I get → how much →
 * why trust you → what if → what else → act.
 */
export const LandingPage = ({
  data,
  path,
  crumbs,
  related,
}: {
  data: LandingData;
  path: string;
  crumbs: Crumb[];
  related: { title: string; accent?: string; links: CrossLink[] };
}) => (
  <PageShell>
    <JsonLd
      data={serviceJsonLd({
        name: data.meta.title.split(" | ")[0],
        description: data.meta.description,
        path,
        price: data.tariff === "growth" ? GROWTH_PRICES.launch : PRICES.launch,
      })}
    />
    <PageHero
      crumbs={crumbs}
      title={data.hero.title}
      accent={data.hero.titleAccent}
      after={data.hero.titleAfter}
      lead={data.hero.lead}
      bullets={data.hero.bullets}
      cta={data.hero.cta}
      formMessage={data.formMessage}
      visual={<LandingVisual visual={data.visual} />}
      tariff={data.tariff}
    />
    <Pain
      title={data.pains.title}
      accent={data.pains.accent}
      items={data.pains.items}
    />
    <Included {...data.included} tone="paper" />
    <SnakeDivider />
    {data.tariff === "growth" ? <Tariffs /> : <TwoSteps />}
    <Works tag={data.worksTag} />
    <Faq items={data.faq} />
    <CrossLinks {...related} />
    <CTASection defaultMessage={data.formMessage} />
  </PageShell>
);
