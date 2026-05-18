import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";

const PROBLEMS = [
  { icon: "📦", title: "Inventory Blind Spots", color: "rgba(239,68,68,0.1)",
    desc: "Dead stock piles up while fast-moving items go out of stock. No real-time inventory visibility means constant losses." },
  { icon: "💸", title: "Credit Leakage", color: "rgba(245,158,11,0.1)",
    desc: "Outstanding receivables go untracked. No alerts, no aging analysis — cash flow suffers and collections are chaotic." },
  { icon: "📊", title: "Manual Reporting Chaos", color: "rgba(139,92,246,0.1)",
    desc: "Hours wasted in Excel every week. Data is stale before it reaches decision-makers. No single source of truth." },
  { icon: "🎯", title: "Poor Sales Visibility", color: "rgba(59,130,246,0.1)",
    desc: "Which products, regions, or salespersons are underperforming? Without analytics, there's no way to know — or fix it." },
  { icon: "🔮", title: "No Demand Forecasting", color: "rgba(6,182,212,0.1)",
    desc: "Seasonal spikes catch businesses off-guard. Over-ordering or under-ordering eats margins and damages retailer relationships." },
  { icon: "⚡", title: "Slow Decision-Making", color: "rgba(16,185,129,0.1)",
    desc: "By the time data is compiled and understood, the window for action has passed. Reactive, not proactive management." },
];

export function Problems() {
  return (
    <section className="py-24 px-6 bg-bg-2">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <SectionTag>The Problem</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
            Traditional distributors are<br />flying blind
          </h2>
          <p className="text-text-2 text-lg font-light max-w-xl mx-auto">
            Most FMCG and wholesale businesses run on spreadsheets, gut feel, and delayed reports — missing millions in inefficiencies every year.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-border rounded-2xl overflow-hidden divide-border" style={{ display: 'grid' }}>
          {PROBLEMS.map((p, i) => (
            <RevealOnScroll key={i} delay={i * 60}
              className="p-7 border border-border hover:bg-surface-2 transition-colors">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ background: p.color }}>
                {p.icon}
              </div>
              <h3 className="font-semibold text-base mb-2">{p.title}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{p.desc}</p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
