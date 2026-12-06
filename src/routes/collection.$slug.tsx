import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Performance, PageIntro } from "@/components/apex/experience";
import { getVehicle, pageHead } from "@/lib/vehicles";
export const Route = createFileRoute("/collection/$slug")({
  loader: ({ params }) => {
    const vehicle = getVehicle(params.slug);
    if (!vehicle) throw notFound();
    return vehicle;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Vehicle unavailable",
      loaderData?.description ?? "Explore the APEX MOTORS collection.",
      loaderData?.image,
    ),
  component: VehiclePage,
});
function VehiclePage() {
  const vehicle = Route.useLoaderData();
  return (
    <main className="inner-page">
      <PageIntro eyebrow={vehicle.category} title={vehicle.name} text={vehicle.description} />
      <img
        className="detail-image"
        src={vehicle.image}
        alt={`${vehicle.name} in ${vehicle.color}`}
        width={1536}
        height={1024}
        fetchPriority="high"
      />
      <section className="section detail-content">
        <div>
          <div className="eyebrow">DESIGNED TO MOVE YOU</div>
          <h2>PURE CHARACTER.</h2>
          <p className="mt-6">{vehicle.description}</p>
          <p className="mt-4">
            Illustrative concept price: {vehicle.price} USD. Vehicle imagery and specifications
            represent an original design concept, not a production vehicle available for sale.
          </p>
          <Button variant="premium" className="mt-7" asChild>
            <Link to="/test-drive" search={{ vehicle: vehicle.slug }}>
              Request a test drive <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <dl className="detail-list">
          <div>
            <dt>ENGINE CONCEPT</dt>
            <dd>{vehicle.engine}</dd>
          </div>
          <div>
            <dt>EXTERIOR FINISH</dt>
            <dd>{vehicle.color}</dd>
          </div>
          <div>
            <dt>POWER</dt>
            <dd>{vehicle.hp} hp</dd>
          </div>
          <div>
            <dt>0–100 KM/H</dt>
            <dd>{vehicle.acceleration.toFixed(1)} seconds</dd>
          </div>
          <div>
            <dt>TOP SPEED</dt>
            <dd>{vehicle.speed} km/h</dd>
          </div>
          <div>
            <dt>ILLUSTRATIVE PRICE</dt>
            <dd>{vehicle.price} USD</dd>
          </div>
        </dl>
      </section>
      <Performance vehicle={vehicle} />
    </main>
  );
}
