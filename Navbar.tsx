import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";
import { SERVICES } from "@/lib/utils";

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="mb-14">
          <SectionTag>Our Solutions</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
            Analytics built for<br />the real economy
          </h2>
          <p className="text-text-2 text-lg font-light max-w-xl">
            End-to-end business intelligence consulting tailored to FMCG distributors, wholesalers, and SME trading businesses.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <RevealOnScroll key={s.id} delay={i * 60}>
              <Link href={`/services#${s.id}`}
                className="group block bg-surface border border-border rounded-2xl p-6 hover:border-blue/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="text-2xl mb-4">{s.icon}</div>
                <h3 className="font-semibold text-base mb-2">{s.title}</h3>
                <p className="text-sm text-text-2 leading-relaxed mb-4">{s.short}</p>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-blue border border-blue/30 rounded px-2 py-0.5">
                  {s.tag}
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
