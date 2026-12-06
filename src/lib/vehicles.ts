import hero from "@/assets/hero.asset.json";
import red from "@/assets/red.asset.json";
import silver from "@/assets/silver.asset.json";
import black from "@/assets/black.asset.json";
export const heroImage = hero.url;
export const vehicles = [
  {
    slug: "velocity-gt",
    name: "VELOCITY GT",
    category: "THE GRAND TOURER",
    price: "$189,000",
    hp: 620,
    acceleration: 3.2,
    speed: 325,
    image: red.url,
    color: "Crimson metallic",
    engine: "4.0L twin-turbo V8",
    description:
      "An instinct for the extraordinary. Sculpted proportions meet effortless power in a grand tourer conceived for the road ahead.",
  },
  {
    slug: "phantom-r",
    name: "PHANTOM R",
    category: "THE SUPERCAR",
    price: "$285,000",
    hp: 780,
    acceleration: 2.8,
    speed: 350,
    image: silver.url,
    color: "Liquid silver",
    engine: "5.2L naturally aspirated V10",
    description:
      "Precision without compromise. A mid-engine concept that brings visceral response, aerodynamic purpose, and pure driving emotion into focus.",
  },
  {
    slug: "zenith-s",
    name: "ZENITH S",
    category: "THE PERFORMANCE COUPE",
    price: "$215,000",
    hp: 680,
    acceleration: 3.0,
    speed: 335,
    image: black.url,
    color: "Obsidian satin",
    engine: "4.0L twin-turbo V8",
    description:
      "Quiet confidence. An athletic silhouette with a refined soul, designed to make every journey feel exceptional.",
  },
] as const;
export type Vehicle = (typeof vehicles)[number];
export function getVehicle(slug: string) {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | APEX MOTORS` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | APEX MOTORS` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
