import { describe, expect, it } from "vitest";
import { bookingSchema } from "@/lib/booking";
import { getVehicle } from "@/lib/vehicles";
import { socialProfiles, workingSocialUrl } from "@/lib/contact";
const valid = {
  name: "Alex Driver",
  email: "alex@example.com",
  vehicle: "phantom-r",
  date: "2026-12-07",
};
describe("Test-drive requests", () => {
  it("requires a name", () => {
    expect(bookingSchema("2026-12-06").safeParse({ ...valid, name: "" }).success).toBe(false);
  });
  it("requires a valid email", () => {
    expect(bookingSchema("2026-12-06").safeParse({ ...valid, email: "alex" }).success).toBe(false);
  });
  it("accepts a collection vehicle", () => {
    expect(bookingSchema("2026-12-06").safeParse(valid).success).toBe(true);
    expect(getVehicle("phantom-r")?.slug).toBe("phantom-r");
  });
  it("rejects an unknown preferred vehicle", () => {
    expect(bookingSchema("2026-12-06").safeParse({ ...valid, vehicle: "unknown" }).success).toBe(
      false,
    );
  });
  it("rejects a past date", () => {
    expect(bookingSchema("2026-12-06").safeParse({ ...valid, date: "2026-12-05" }).success).toBe(
      false,
    );
  });
  it("rejects a nonexistent calendar date", () => {
    expect(bookingSchema("2026-12-06").safeParse({ ...valid, date: "2027-02-30" }).success).toBe(
      false,
    );
  });
});
describe("Demonstration social profiles", () => {
  it("has no fabricated working profile links", () => {
    expect(socialProfiles.map((profile) => profile.url)).toEqual([null, null, null, null]);
  });
  it("only activates configured secure links", () => {
    expect(workingSocialUrl("javascript:alert(1)")).toBe(null);
    expect(workingSocialUrl("https://instagram.com/apex")).toBe("https://instagram.com/apex");
  });
});
