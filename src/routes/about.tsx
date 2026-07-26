import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Cooling Expert — Trusted HVAC Company in Pakistan" },
      { name: "description", content: "Learn about Cooling Expert — a leading HVAC, refrigeration and maintenance services provider serving homes, offices and industry across Pakistan." },
      { property: "og:title", content: "About Cooling Expert" },
      { property: "og:description", content: "Certified technicians, honest pricing, and reliable service across Pakistan." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative py-24 bg-gradient-to-br from-primary to-primary-glow text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_60%,white,transparent_40%)]" />
        <div className="container-wide relative">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">About Us</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">
            Reliable cooling care, built on trust and expertise.
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 text-lg">
            Cooling Expert is Pakistan's trusted partner for professional HVAC, refrigeration, electrical, and preventive maintenance services.
          </p>
        </div>
      </section>

      <section className="container-wide py-20 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <SectionHeader
            center={false}
            eyebrow="Who we are"
            title="A team engineered around your comfort."
            description="We combine skilled technicians, modern diagnostic tools, and genuine spare parts to deliver dependable service — every single visit."
          />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            From residential split ACs to large industrial chiller plants, our engineers handle installation, repair, and long-term maintenance with the same commitment to quality. Transparent pricing, on-time arrival, and clean workmanship are non-negotiable.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Award, title: "10+ Years", body: "Industry experience" },
            { icon: HeartHandshake, title: "Customer-first", body: "Approach to every job" },
            { icon: ShieldCheck, title: "Warranty", body: "On all installations" },
            { icon: Sparkles, title: "Genuine Parts", body: "OEM-grade components" },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6">
              <Icon className="w-8 h-8 text-primary" />
              <div className="mt-3 font-semibold text-ink">{title}</div>
              <div className="text-sm text-muted-foreground">{body}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Our Mission"
            title="Reliable, affordable, high-quality service — for everyone."
            description="We exist to make professional cooling and technical services accessible to every home and business in Pakistan, without compromise on quality."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: "Experienced Professionals", body: "Certified engineers with deep field expertise across all HVAC brands and system types." },
              { title: "Customer-First Approach", body: "Clear communication, punctual visits, and follow-through until you're fully satisfied." },
              { title: "Affordable, Honest Pricing", body: "Detailed quotes upfront — no surprises, no hidden fees, no upselling." },
              { title: "Fast Response Time", body: "Same-day scheduling and 24/7 emergency callouts for critical breakdowns." },
              { title: "Emergency Services", body: "Round-the-clock support so your cooling systems are never down for long." },
              { title: "Full-Spectrum Expertise", body: "One team for residential, commercial, and industrial HVAC needs." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-card border border-border p-6">
                <h3 className="font-semibold text-lg text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
