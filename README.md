import { SectionTag } from "@/components/ui/SectionTag";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SERVICES } from "@/lib/utils";
import { CTA } from "@/components/sections/CTA";
import Link from "next/link";

export const metadata = {
  title: "Services — StratEdge",
  description: "Power BI dashboards, inventory analytics, credit tracking, demand forecasting, and executive dashboards for FMCG distributors.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="max-w-4xl mx-auto text-center">
          <SectionTag>Our Services</SectionTag>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
            Analytics built for<br /><span className="text-gradient-brand">distribution businesses</span>
          </h1>
          <p className="text-xl text-text-2 font-light max-w-2xl mx-auto">
            End-to-end business intelligence consulting — from data audit to live dashboards to ongoing optimization.
          </p>
        </div>
      </section>

      {/* Services detail */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-24">
          {SERVICES.map((s, i) => (
            <RevealOnScroll key={s.id} id={s.id}>
              <div className={`grid md:grid-cols-2 gap-12 items-start ${i % 2 === 1 ? "md:[direction:rtl] [&>*]:[direction:ltr]" : ""}`}>
                {/* Info */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-4xl">{s.icon}</span>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-blue">{s.tag}</div>
                      <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
                    </div>
                  </div>
                  <p className="text-text-2 leading-relaxed mb-6">{s.description}</p>

                  <div className="bg-surface border border-border rounded-xl p-5 mb-6">
                    <div className="text-xs font-semibold uppercase tracking-widest text-danger mb-3">The Problem</div>
                    <p className="text-sm text-text-2">{s.problem}</p>
                  </div>

                  <Link href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue hover:bg-blue/80 text-white text-sm font-semibold transition-all hover:-translate-y-0.5">
                    Get Started →
                  </Link>
                </div>

                {/* Benefits + Deliverables */}
                <div className="flex flex-col gap-5">
                  <div className="bg-surface border border-border rounded-2xl p-6">
                    <div className="text-xs font-semibold uppercase tracking-widest text-green mb-4">Benefits</div>
                    <ul className="flex flex-col gap-2.5">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-text-2">
                          <span className="text-green mt-0.5 shrink-0">✓</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-surface border border-border rounded-2xl p-6">
                    <div className="text-xs font-semibold uppercase tracking-widest text-blue mb-4">Deliverables</div>
                    <ul className="flex flex-col gap-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-text-2">
                          <span className="text-blue mt-0.5 shrink-0">→</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              {i < SERVICES.length - 1 && <div className="mt-24 h-px bg-border" />}
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
