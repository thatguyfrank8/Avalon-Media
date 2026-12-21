import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { getService, servicePageHead } from "@/data/services";

const service = getService("seo-optimization");

export const Route = createFileRoute("/seo-optimization")({
  head: () => servicePageHead(service),
  component: SeoOptimizationPage,
});

function SeoOptimizationPage() {
  return <ServicePage service={service} />;
}
