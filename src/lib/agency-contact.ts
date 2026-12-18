export const strategySessionMinutes = 30;
export const strategySessionBookingUrl = "https://calendly.com/frankokey469/30min";
export const agencyWhatsAppNumber = "2348028608476";
export const agencyWhatsAppUrl = `https://wa.me/${agencyWhatsAppNumber}`;

export function getStrategySessionRequestUrl() {
  const message = `Hi AVALON MEDIA, I'd like to arrange a free ${strategySessionMinutes}-minute strategy session.`;
  return `${agencyWhatsAppUrl}?text=${encodeURIComponent(message)}`;
}