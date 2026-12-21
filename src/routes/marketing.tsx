import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { getService, servicePageHead } from "@/data/services";

const service = getService("marketing");

export const Route = createFileRoute("/marketing")({
  head: () => servicePageHead(service),
  component: MarketingPage,
});

function MarketingPage() {
  return <ServicePage service={service} />;
}
