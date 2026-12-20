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

  it("starts with an empty Calendly URL for later configuration", () => {
    expect(strategySessionBookingUrl).toBe("");
  });

  it("routes enquiries to AVALON MEDIA", () => {
    expect(agencyWhatsAppUrl).toBe("https://wa.me/2348028608476");
    expect(new URL(getStrategySessionRequestUrl()).pathname).toBe("/2348028608476");
  });
});
