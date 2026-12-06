import { createFileRoute } from "@tanstack/react-router";
import { Hero, Collection, Story, Performance, Gallery } from "@/components/apex/experience";
import { BookingSection } from "@/components/apex/booking-form";
import { heroImage, pageHead } from "@/lib/vehicles";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Beyond the Limits",
      "Discover APEX MOTORS: original luxury automotive concepts, uncompromising performance, and personal driving experiences.",
      heroImage,
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <Hero />
      <Collection />
      <Story />
      <Performance />
      <Gallery />
      <BookingSection />
    </main>
  );
}
