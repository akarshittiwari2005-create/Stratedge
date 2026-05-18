import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";

const STEPS = [
  { num: "01", title: "Discovery", desc: "Deep-dive into your business, data sources, operations, and KPI goals." },
  { num: "02", title: "Data Audit", desc: "Assess data quality, ERP integrations, and existing reporting processes." },
  { num: "03", title: "Dashboard Build", desc: "Design and build Power BI dashboards tailored to your exact workflows." },
  { num: "04", title: "Deployment", desc: "Go live with training, access setup, and automated data refresh pipelines." },
  { num: "05", title: "Optimization", desc: "Ongoing support, new KPIs, and continuous improvement of your analytics stack." },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-16">
          <SectionTag>Our Process</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
            From messy data to<br />clear decisions
          </h2>
          <p className="text-text-2 text-lg font-light max-w-xl mx-auto">
            A structured consulting methodology that delivers production-grade analytics — typically within 3–6 weeks.
          </p>
        </RevealOnScroll>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-2 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {STEPS.map((step, i) => (
              <RevealOnScroll key={step.num} delay={i * 100} className="text-center relative">
                <div className="w-12 h-12 rounded-xl bg-surface border border-border-2 flex items-center justify-center font-bold text-sm text-blue mx-auto mb-4 relative z-10">
                  {step.num}
                </div>
                <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-text-2 leading-relaxed">{step.desc}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
