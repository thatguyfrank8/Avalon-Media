import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { getService, servicePageHead } from "@/data/services";

const service = getService("design");

export const Route = createFileRoute("/design")({
  head: () => servicePageHead(service),
  component: DesignPage,
});

function DesignPage() {
  return <ServicePage service={service} />;
}
