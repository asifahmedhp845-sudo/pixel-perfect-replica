import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, type Booking } from "./booking";
export const requestTestDrive = createServerFn({ method: "POST" })
  .inputValidator((input: Booking) => bookingSchema().parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("test_drive_requests")
      .insert({
        name: data.name,
        email: data.email,
        vehicle: data.vehicle,
        preferred_date: data.date,
      });
    if (error) throw new Error("Your request could not be saved. Please try again.");
    return { received: true };
  });
