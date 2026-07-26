import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Snowflake, Wrench, Wind, Building2, Refrigerator, Camera,
  ShieldCheck, Clock, BadgeCheck, MapPin, Zap, Users,
  Phone, MessageCircle, ArrowRight, Star, CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { serviceCategories, site } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cooling Expert — AC Repair & HVAC Services in Pakistan" },
      {
        name: "description",
        content:
          "Trusted AC repair, HVAC installation, chiller, VRF, refrigeration, and CCTV services across Pakistan. 24/7 emergency support by certified technicians.",
      },
      { property: "og:title", content: "Cooling Expert — AC Repair & HVAC Services in Pakistan" },
      { property: "og:description", content: "24/7 professional cooling, HVAC and refrigeration services across Pakistan." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const iconMap = {
  snowflake: Snowflake, wrench: Wrench, wind: Wind,
  building: Building2, refrigerator: Refrigerator, camera: Camera,
} as const;

const trustBadges = [
  { icon: Clock, label: "24/7 Emergency" },
  { icon: ShieldCheck, label: "Certified Technicians" },
  { icon: Building2, label: "Residential & Commercial" },
  { icon: MapPin, label: "All Pakistan" },
  { icon: Zap, label: "Fast Response" },
  { icon: BadgeCheck, label: "Quality Guaranteed" },
];

const whyPoints = [
  { icon: Users, title: "Experienced Technicians", body: "Trained engineers with years of HVAC field expertise." },
  { icon: Clock, title: "24/7 Emergency Support", body: "Round-the-clock response for critical breakdowns." },
  { icon: BadgeCheck, title: "Affordable Pricing", body: "Transparent quotes with no hidden charges." },
  { icon: ShieldCheck, title: "Genuine Spare Parts", body: "Only OEM-grade parts for long-lasting repairs." },
  { icon: Zap, title: "Fast Response", body: "Same-day service across major Pakistan cities." },
  { icon: Star, title: "Satisfaction Guaranteed", body: "Backed by service warranty and quality checks." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Certified Cooling Expert technician servicing a modern split air conditioner"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative container-wide py-24 text-white">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              24/7 EMERGENCY AC REPAIR AVAILABLE
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
              Professional AC Repair & HVAC Solutions Across Pakistan
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90 max-w-2xl">
              Reliable cooling services for homes, offices, commercial buildings and industrial facilities — with fast response and experienced technicians.
            </p>
            <p className="mt-4 text-white/80 max-w-2xl">
              Complete HVAC installation, AC repair, preventive maintenance, ducting, refrigeration, VRF systems, chillers, CCTV installation, and annual maintenance contracts.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                <Phone className="w-4 h-4" /> Book a Service
              </Link>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 border border-white/15 backdrop-blur text-sm font-medium">
                  <Icon className="w-4 h-4 shrink-0" /> {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-wide py-20">
        <SectionHeader
          eyebrow="Our Services"
          title="End-to-end cooling & technical services"
          description="From single-room split AC repair to full-scale industrial HVAC design — one trusted partner for every job."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((cat) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap];
            return (
              <div key={cat.title} className="group relative rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center shadow-[var(--shadow-card)]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{cat.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{cat.blurb}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  {cat.items.slice(0, 4).map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary shrink-0" /> {i}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-gradient-to-b from-secondary to-background py-20">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Why Cooling Expert"
            title="Trusted by homes and businesses across Pakistan"
            description="A dependable partner with the right people, parts, and process — every single visit."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyPoints.map(({ icon: Icon, title, body }) => (
              <div key={title} className="glass-card rounded-2xl p-6">
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS PREVIEW */}
      <section className="container-wide py-20">
        <SectionHeader
          eyebrow="Our Process"
          title="Simple, transparent, and reliable"
          description="A clear six-step workflow so you always know what happens next."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Contact Us", "Free Consultation", "Inspection & Quotation",
            "Professional Installation or Repair", "Quality Testing", "Customer Satisfaction",
          ].map((step, i) => (
            <div key={step} className="relative rounded-2xl border border-border bg-card p-6">
              <div className="text-5xl font-bold gradient-text opacity-90">0{i + 1}</div>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
