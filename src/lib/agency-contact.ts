import { WHATSAPP } from "@/config/site";

export const strategySessionMinutes = 30;
export const strategySessionBookingUrl = "https://calendly.com/avalonmedia/30min";
export const agencyWhatsAppUrl = WHATSAPP;

export function getStrategySessionRequestUrl() {
  const message = `Hi AVALON MEDIA, I'd like to arrange a free ${strategySessionMinutes}-minute strategy session.`;
  return `${agencyWhatsAppUrl}?text=${encodeURIComponent(message)}`;
}
