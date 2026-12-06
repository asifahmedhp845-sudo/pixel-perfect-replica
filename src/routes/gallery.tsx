import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Gallery } from "@/components/apex/experience";
import { heroImage, pageHead } from "@/lib/vehicles";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "The Gallery",
      "Explore cinematic photography of APEX MOTORS original automotive concepts and precision design details.",
      heroImage,
    ),
  component: GalleryPage,
});
function GalleryPage() {
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="THE ART OF THE AUTOMOBILE"
        title="EVERY ANGLE. EXTRAORDINARY."
        text="From a sculpted silhouette to the smallest detail. A closer look at the APEX concept collection."
      />
      <Gallery full />
    </main>
  );
}
