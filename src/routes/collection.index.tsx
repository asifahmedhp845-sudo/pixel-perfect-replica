import { createFileRoute } from "@tanstack/react-router";
import { Collection, PageIntro } from "@/components/apex/experience";
import { pageHead, vehicles } from "@/lib/vehicles";
export const Route = createFileRoute("/collection/")({
  head: () =>
    pageHead(
      "The Collection",
      "Explore three original APEX performance concepts, from grand touring to mid-engine exhilaration.",
      vehicles[0].image,
    ),
  component: CollectionPage,
});
function CollectionPage() {
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="THREE EXPRESSIONS. ONE PHILOSOPHY."
        title="THE APEX COLLECTION."
        text="Distinct personalities. A shared obsession. Discover the concept that speaks to your driving instinct."
      />
      <Collection />
    </main>
  );
}
