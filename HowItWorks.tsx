import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionTag } from "@/components/ui/SectionTag";
import { TESTIMONIALS } from "@/lib/utils";

export function Testimonials() {
  return (
    <section className="py-24 px-6 bg-bg-2">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <SectionTag>Testimonials</SectionTag>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            What our clients say
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={i} delay={i * 60}>
              <div className="bg-surface border border-border rounded-2xl p-6 flex flex-col h-full hover:border-border-2 transition-colors">
                <div className="text-amber text-sm tracking-widest mb-4">{"★".repeat(t.rating)}</div>
                <p className="text-sm text-text-2 leading-relaxed italic flex-1 mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-text-3">{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
