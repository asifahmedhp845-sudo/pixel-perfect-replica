import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Performance } from "@/components/apex/experience";
import { pageHead, vehicles } from "@/lib/vehicles";
export const Route = createFileRoute("/performance")({
  head: () =>
    pageHead(
      "Performance",
      "Compare the power, acceleration, and top-speed ambitions of the APEX MOTORS concept collection.",
      vehicles[1].image,
    ),
  component: PerformancePage,
});
function PerformancePage() {
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="ENGINEERED FOR EMOTION"
        title="POWER WITH PURPOSE."
        text="Performance is more than a figure. It is the immediate response, the confidence in a corner, and the exhilaration that follows."
      />
      {vehicles.map((vehicle) => (
        <div key={vehicle.slug}>
          <img
            src={vehicle.image}
            alt={vehicle.name}
            width={1536}
            height={1024}
            className="detail-image mt-10"
            loading="lazy"
          />
          <Performance vehicle={vehicle} />
        </div>
      ))}
    </main>
  );
}
