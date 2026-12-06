import { z } from "zod";
export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function bookingSchema(today = localDate()) {
  return z.object({
    name: z.string().trim().min(1, "Please enter your name.").max(100),
    email: z.string().trim().email("Please enter a valid email address.").max(254),
    vehicle: z.enum(["velocity-gt", "phantom-r", "zenith-s"], {
      error: "Please select a vehicle.",
    }),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a date.")
      .refine((value) => {
        const date = new Date(`${value}T12:00:00Z`);
        return (
          Number.isFinite(date.getTime()) &&
          date.toISOString().slice(0, 10) === value &&
          value >= today
        );
      }, "Please select today or a future date."),
  });
}
export type Booking = z.infer<ReturnType<typeof bookingSchema>>;
