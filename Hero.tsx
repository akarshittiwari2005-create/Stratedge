import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";

const RESULTS = [
  { num: "↓ 40%", title: "Dead Stock Reduction",
    desc: "A Tata FMCG distributor in UP reduced dead stock from ₹18L to ₹11L in 60 days using inventory heat maps and reorder alerts." },
  { num: "3× Faster", title: "Reporting Cycles",
    desc: "Weekly MIS reports that used to take 8 hours now auto-generate in under 15 minutes with live Power BI dashboards." },
  { num: "₹12L+", title: "Recovered Receivables",
    desc: "Credit aging dashboards helped a mid-size wholesaler recover ₹12.4L in overdue payments within the first quarter." },
  { num: "+18%", title: "Sales Efficiency",
    desc: "Route and territory analytics enabled a 6-person sales team to increase productive calls by 18% without adding headcount." },
  { num: "96%", title: "Forecast Accuracy",
    desc: "Demand forecasting models achieved 96% accuracy across 800+ SKUs for a beverage distributor during peak season." },
  { num: "Day 1", title: "Insights from Day One",
    desc: "Most clients see meaningful dashboard insights on the first day of deployment — not weeks later after setup." },
];

export function Results() {
  return (
    <section id="results" className="py-24 px-6 bg-bg-2">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="mb-14">
          <SectionTag>Client Results</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
            Numbers that speak<br />for themselves
          </h2>
          <p className="text-text-2 text-lg font-light max-w-xl">
            Real outcomes from businesses that replaced spreadsheets with StratEdge intelligence systems.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RESULTS.map((r, i) => (
            <RevealOnScroll key={i} delay={i * 60}>
              <div className="bg-surface border border-border rounded-2xl p-6 hover:border-border-2 transition-colors">
                <div className="text-3xl font-bold tracking-tight text-gradient-green mb-2">{r.num}</div>
                <h3 className="font-semibold text-sm mb-2">{r.title}</h3>
                <p className="text-xs text-text-2 leading-relaxed">{r.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
