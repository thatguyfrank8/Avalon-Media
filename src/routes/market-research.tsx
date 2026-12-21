import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { getService, servicePageHead } from "@/data/services";

const service = getService("market-research");

export const Route = createFileRoute("/market-research")({
  head: () => servicePageHead(service),
  component: MarketResearchPage,
});

function MarketResearchPage() {
  return <ServicePage service={service} />;
}
