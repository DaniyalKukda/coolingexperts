import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";
import heroImg from "@/assets/hero.jpg";
import chiller from "@/assets/gallery-chiller.jpg";
import ducting from "@/assets/gallery-ducting.jpg";
import vrf from "@/assets/gallery-vrf.jpg";
import split from "@/assets/gallery-split.jpg";
import refrig from "@/assets/gallery-refrigeration.jpg";
import cctv from "@/assets/gallery-cctv.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery — HVAC, Chillers, Ducting & More | Cooling Expert" },
      { name: "description", content: "Photos of AC installations, HVAC systems, chiller plants, VRF, ducting, refrigeration, and CCTV work delivered by Cooling Expert across Pakistan." },
      { property: "og:title", content: "Gallery | Cooling Expert" },
      { property: "og:description", content: "See our HVAC installation and service work." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const images = [
  { src: split, alt: "Split AC installed in a modern residential living room" },
  { src: heroImg, alt: "Technician servicing a wall-mounted split air conditioner" },
  { src: chiller, alt: "Industrial chiller plant with piping and controls" },
  { src: vrf, alt: "VRF outdoor condenser units on commercial rooftop" },
  { src: ducting, alt: "HVAC ducting installation in a commercial ceiling" },
  { src: refrig, alt: "Commercial cold room refrigeration with stainless shelving" },
  { src: cctv, alt: "Technician installing a CCTV camera on a building facade" },
];

function Gallery() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Gallery</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Recent HVAC and cooling projects.</h1>
        </div>
      </section>

      <section className="container-wide py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 [grid-auto-rows:220px] md:[grid-auto-rows:260px]">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`relative overflow-hidden rounded-2xl border border-border group ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {img.alt}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
