import { describe, expect, it } from "vitest";
import {
  agencyWhatsAppUrl,
  getStrategySessionRequestUrl,
  strategySessionBookingUrl,
  strategySessionMinutes,
} from "@/lib/agency-contact";

describe("Agency session requests", () => {
  it("offers a 30-minute strategy session", () => {
    expect(strategySessionMinutes).toBe(30);
  });

  it("uses the configured Calendly booking link", () => {
    expect(strategySessionBookingUrl).toBe(
      "https://calendly.com/avalonmedia/30min?hide_gdpr_banner=1&primary_color=d05301",
    );
  });

  it("routes enquiries to AVALON MEDIA", () => {
    expect(agencyWhatsAppUrl).toBe("https://wa.me/2348028608476");
    expect(new URL(getStrategySessionRequestUrl()).pathname).toBe("/2348028608476");
  });
});
