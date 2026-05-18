"use client";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

const STATS = [
  { value: 40, suffix: "%", label: "Average dead stock reduction" },
  { value: 3, suffix: "×", label: "Faster reporting cycles" },
  { value: 12, prefix: "₹", suffix: "L+", label: "Avg recovered per year via credit analytics" },
  { value: 98, suffix: "%", label: "Client dashboard adoption rate" },
];

export function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section className="py-8 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 border border-border rounded-2xl overflow-hidden divide-x divide-y md:divide-y-0 divide-border bg-surface">
          {STATS.map((s, i) => (
            <div key={i} className="p-8 text-center">
              <div className="text-4xl font-bold tracking-tight text-gradient-brand mb-1">
                {inView ? (
                  <>
                    {s.prefix || ""}
                    <CountUp end={s.value} duration={2} delay={i * 0.15} />
                    {s.suffix}
                  </>
                ) : `${s.prefix || ""}0${s.suffix}`}
              </div>
              <div className="text-xs text-text-3 mt-1 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
