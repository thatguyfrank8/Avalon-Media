import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { getService, servicePageHead } from "@/data/services";

const service = getService("technology");

export const Route = createFileRoute("/technology")({
  head: () => servicePageHead(service),
  component: TechnologyPage,
});

function TechnologyPage() {
  return <ServicePage service={service} />;
}
