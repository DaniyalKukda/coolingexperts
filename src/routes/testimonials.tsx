import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Customer Reviews & Testimonials | Cooling Expert Pakistan" },
      { name: "description", content: "Read verified customer reviews of Cooling Expert HVAC and AC repair services from homeowners, offices, restaurants, and commercial clients in Pakistan." },
      { property: "og:title", content: "Client Testimonials | Cooling Expert" },
      { property: "og:description", content: "Real stories from customers we've served." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

const reviews = [
  { name: "Ahmed R.", role: "Homeowner, Karachi", text: "Same-day response for our AC breakdown in peak summer. Technician was professional, quick, and honest about pricing." },
  { name: "Sana K.", role: "Office Manager, DHA", text: "We use Cooling Expert for our annual AMC. Zero downtime, tidy work, and clear reports every visit." },
  { name: "Bilal H.", role: "Restaurant Owner", text: "Fixed our walk-in cold room the same night. Saved our stock. Fair price and excellent technicians." },
  { name: "Fatima A.", role: "Facility Manager", text: "Chiller maintenance done exactly as scoped. Detailed pre-visit checklist and clean post-visit report." },
  { name: "Zain M.", role: "Homeowner, Clifton", text: "Deep chemical cleaning made a huge difference. Cooling improved instantly and bills went down." },
  { name: "Ayesha N.", role: "Clinic Administrator", text: "VRF install completed on schedule. Very organized project handling from quote to commissioning." },
];

function Testimonials() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Testimonials</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Loved by homes and businesses across Pakistan.</h1>
        </div>
      </section>

      <section className="container-wide py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform">
              <Quote className="w-8 h-8 text-primary/30" />
              <div className="flex gap-0.5 mt-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-border">
                <div className="font-semibold text-ink">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
