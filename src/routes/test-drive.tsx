import { createFileRoute } from "@tanstack/react-router";
import { BookingSection } from "@/components/apex/booking-form";
import { PageIntro } from "@/components/apex/experience";
import { getVehicle, pageHead } from "@/lib/vehicles";
export const Route = createFileRoute("/test-drive")({
  validateSearch: (search: Record<string, unknown>): { vehicle?: string } => {
    const value = search["vehicle"];
    return typeof value === "string" && getVehicle(value) ? { vehicle: value } : {};
  },
  head: () =>
    pageHead(
      "Request a Test Drive",
      "Express your interest in a personal APEX MOTORS concept driving experience.",
    ),
  component: TestDrivePage,
});
function TestDrivePage() {
  const { vehicle } = Route.useSearch();
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="YOUR PERSONAL APEX EXPERIENCE"
        title="THE ROAD IS CALLING."
        text="Choose your preferred concept and date. Your request is saved securely; it is not an appointment confirmation."
      />
      <div className="mt-12">
        <BookingSection key={vehicle} selected={vehicle ?? ""} />
      </div>
    </main>
  );
}
