import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Clock, MapPin, ShieldCheck, Sparkles, Star, Users, Wrench, Zap } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Cooling Expert — Certified HVAC Team in Pakistan" },
      { name: "description", content: "Certified technicians, 24/7 support, genuine parts, honest pricing, and service across Pakistan — see why customers trust Cooling Expert." },
      { property: "og:title", content: "Why Choose Cooling Expert" },
      { property: "og:description", content: "The trusted HVAC partner for homes and businesses across Pakistan." },
      { property: "og:url", content: "/why-choose-us" },
    ],
    links: [{ rel: "canonical", href: "/why-choose-us" }],
  }),
  component: Why,
});

const points = [
  { icon: Users, title: "Experienced Technicians", body: "Certified engineers trained across all major HVAC brands and systems." },
  { icon: Clock, title: "24/7 Emergency Support", body: "Round-the-clock response so you never wait when cooling goes down." },
  { icon: BadgeCheck, title: "Affordable Prices", body: "Transparent, itemized quotes — no hidden charges, ever." },
  { icon: ShieldCheck, title: "Genuine Spare Parts", body: "Only OEM-grade parts for long-lasting, warranty-backed repairs." },
  { icon: Zap, title: "Fast Response", body: "Same-day scheduling in major cities across Pakistan." },
  { icon: Star, title: "Satisfaction Guaranteed", body: "Every job backed by our service quality guarantee." },
  { icon: Wrench, title: "Modern Equipment", body: "Advanced diagnostic and cleaning tools for accurate, safe service." },
  { icon: Sparkles, title: "Residential & Commercial Expertise", body: "One trusted partner for every property type and scale." },
  { icon: MapPin, title: "Service Across Pakistan", body: "Coverage across Karachi and other major regions nationwide." },
];

function Why() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Why Cooling Expert</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Nine reasons customers choose us — again and again.</h1>
          <p className="mt-5 max-w-2xl text-white/85 text-lg">A dependable partner with the right people, parts, and process.</p>
        </div>
      </section>

      <section className="container-wide py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card rounded-2xl p-7 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
