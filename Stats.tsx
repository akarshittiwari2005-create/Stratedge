import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";

const INDUSTRIES = [
  { icon: "🛒", label: "FMCG Distribution" },
  { icon: "🏭", label: "Wholesale Trade" },
  { icon: "🏪", label: "Retail Chains" },
  { icon: "🚚", label: "Logistics" },
  { icon: "📦", label: "Supply Chain" },
  { icon: "💼", label: "SME Trading" },
];

export function Industries() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-12">
          <SectionTag>Industries</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Built for the businesses<br />that move India
          </h2>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {INDUSTRIES.map((ind) => (
              <div key={ind.label}
                className="bg-surface border border-border rounded-2xl p-5 text-center hover:border-cyan/50 hover:-translate-y-1 transition-all cursor-default">
                <div className="text-3xl mb-3">{ind.icon}</div>
                <div className="text-xs font-medium text-text-2 leading-snug">{ind.label}</div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
