import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function CTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <div className="relative bg-surface border border-border-2 rounded-3xl p-12 text-center overflow-hidden">
            {/* Accent border */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))", zIndex: 0 }} />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
                Ready to modernize your<br />
                <span className="text-gradient-brand">distribution business?</span>
              </h2>
              <p className="text-text-2 text-lg font-light max-w-xl mx-auto mb-8">
                Book a free 30-minute discovery call. We'll audit your current reporting, identify quick wins, and show you what your business looks like with real analytics.
              </p>
              <div className="flex gap-3 justify-center flex-wrap mb-8">
                <Link href="/contact"
                  className="px-8 py-3.5 rounded-xl bg-blue hover:bg-blue/80 text-white font-semibold transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue/20 text-base">
                  Schedule Consultation →
                </Link>
                <Link href="/case-studies"
                  className="px-8 py-3.5 rounded-xl border border-border-2 text-text hover:border-blue hover:text-blue font-medium transition-all text-base">
                  View Case Studies
                </Link>
              </div>
              <div className="flex items-center justify-center gap-8 flex-wrap text-sm text-text-3">
                <span className="flex items-center gap-2"><span className="text-green">✓</span> Free discovery call</span>
                <span className="flex items-center gap-2"><span className="text-green">✓</span> No commitment required</span>
                <span className="flex items-center gap-2"><span className="text-green">✓</span> Results within 6 weeks</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
