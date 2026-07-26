import { createFileRoute } from "@tanstack/react-router";
import { Snowflake, Wrench, Wind, Building2, Refrigerator, Camera, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { serviceCategories } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "HVAC Services — AC Repair, Chiller, VRF, Refrigeration | Cooling Expert" },
      { name: "description", content: "Complete HVAC services: AC installation & repair, gas charging, chemical cleaning, chillers, VRF, ducting, refrigeration, CCTV and preventive maintenance across Pakistan." },
      { property: "og:title", content: "HVAC & Cooling Services in Pakistan" },
      { property: "og:description", content: "Installation, repair, and AMC for every cooling system — residential, commercial, industrial." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const iconMap = { snowflake: Snowflake, wrench: Wrench, wind: Wind, building: Building2, refrigerator: Refrigerator, camera: Camera } as const;

function Services() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Our Services</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">
            Complete HVAC, refrigeration & electrical services.
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 text-lg">
            Installation, repair, preventive maintenance, and emergency support — for every property type.
          </p>
        </div>
      </section>

      <section className="container-wide py-16 space-y-16">
        {serviceCategories.map((cat) => {
          const Icon = iconMap[cat.icon as keyof typeof iconMap];
          return (
            <div key={cat.title} id={cat.title.toLowerCase().replace(/\s+/g, "-")} className="rounded-3xl bg-card border border-border p-8 md:p-12 shadow-[var(--shadow-card)]">
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center shadow-[var(--shadow-elegant)]">
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-ink">{cat.title}</h2>
                  <p className="mt-2 text-muted-foreground max-w-2xl">{cat.blurb}</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 p-3 rounded-lg bg-secondary/60 border border-border/50">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-foreground/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <CtaBand />
    </>
  );
}
