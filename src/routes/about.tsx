import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Story, detailImage } from "@/components/apex/experience";
import { pageHead } from "@/lib/vehicles";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Our Philosophy",
      "Explore the APEX MOTORS vision: purposeful design, considered craftsmanship, and an uncompromising connection to the road.",
      detailImage,
    ),
  component: AboutPage,
});
function AboutPage() {
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="THE APEX PHILOSOPHY"
        title="A VISION. WITHOUT LIMITS."
        text="APEX MOTORS is an original automotive concept brand built around a belief: extraordinary driving begins with extraordinary attention to detail."
      />
      <div className="mt-12">
        <Story />
      </div>
      <section className="section">
        <div className="eyebrow">PURPOSE IN EVERY LINE</div>
        <h2>DESIGN. CRAFT. EMOTION.</h2>
        <div className="grid md:grid-cols-3 gap-10 mt-9">
          {[
            {
              title: "Purposeful design",
              text: "Sculpted forms that express movement, even at rest. A balance of aerodynamic intent and timeless proportion.",
            },
            {
              title: "Considered craftsmanship",
              text: "A material language of precision: tactile surfaces, clean interfaces, and detail that rewards a closer look.",
            },
            {
              title: "Driving emotion",
              text: "Concepts shaped around the human experience—responsive, engaging, and unmistakably personal.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="section-subtitle mt-4">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
