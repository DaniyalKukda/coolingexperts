import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — How Cooling Expert Delivers Service" },
      { name: "description", content: "A transparent six-step workflow from first contact to customer satisfaction — how Cooling Expert handles every HVAC and repair project." },
      { property: "og:title", content: "Our Service Process | Cooling Expert" },
      { property: "og:description", content: "Six clear steps, so you always know what happens next." },
      { property: "og:url", content: "/process" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
  component: Process,
});

const steps = [
  { title: "Contact Us", body: "Call, WhatsApp, or fill our form — we respond within minutes." },
  { title: "Free Consultation", body: "Share your issue or project scope with our technical team." },
  { title: "Inspection & Quotation", body: "On-site assessment and a clear, itemized quote — upfront." },
  { title: "Professional Installation or Repair", body: "Certified technicians execute cleanly and safely." },
  { title: "Quality Testing", body: "Full performance testing before we call it done." },
  { title: "Customer Satisfaction", body: "Warranty support and follow-up to ensure long-term reliability." },
];

function Process() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Our Process</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Simple, transparent, and dependable — every project.</h1>
        </div>
      </section>

      <section className="container-wide py-20">
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 to-transparent md:-translate-x-1/2" />
          <div className="space-y-8">
            {steps.map((s, i) => (
              <div key={s.title} className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}>
                <div className={`pl-16 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <div className="text-sm font-semibold text-primary">Step {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-1 text-2xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground max-w-md md:inline-block">{s.body}</p>
                </div>
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-glow text-white font-bold flex items-center justify-center shadow-[var(--shadow-elegant)]">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
