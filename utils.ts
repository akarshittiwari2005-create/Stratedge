import { SectionTag } from "@/components/ui/SectionTag";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { BLOG_POSTS } from "@/lib/utils";
import { CTA } from "@/components/sections/CTA";

export const metadata = {
  title: "Insights — StratEdge",
  description: "FMCG analytics, inventory optimization, Power BI guides, and distribution intelligence for Indian businesses.",
};

const CATEGORY_COLORS: Record<string, string> = {
  "Inventory Analytics": "text-blue border-blue/30",
  "Power BI": "text-purple border-purple/30",
  "Credit Analytics": "text-amber border-amber/30",
  "Business Intelligence": "text-cyan border-cyan/30",
  "Forecasting": "text-green border-green/30",
  "Strategy": "text-text-2 border-border-2",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="max-w-4xl mx-auto text-center">
          <SectionTag>Blog & Insights</SectionTag>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
            Intelligence for<br /><span className="text-gradient-brand">distribution leaders</span>
          </h1>
          <p className="text-xl text-text-2 font-light max-w-2xl mx-auto">
            Practical guides, deep dives, and real-world analytics insights for FMCG distributors, wholesalers, and SME trading businesses.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Featured */}
          <RevealOnScroll className="mb-14">
            <div className="bg-surface border border-border-2 rounded-2xl p-8 md:p-10 hover:border-blue/40 transition-colors cursor-pointer">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`text-[10px] font-semibold uppercase tracking-widest border rounded px-2 py-0.5 ${CATEGORY_COLORS[featured.category] || "text-blue border-blue/30"}`}>
                  {featured.category}
                </span>
                <span className="text-[10px] text-text-3 font-mono">Featured · {featured.readTime}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">{featured.title}</h2>
              <p className="text-text-2 leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex gap-2 flex-wrap">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-text-3 bg-bg-3 border border-border rounded px-2 py-0.5">{tag}</span>
                  ))}
                </div>
                <span className="text-sm text-text-3 font-mono">{featured.date}</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((post, i) => (
              <RevealOnScroll key={post.id} delay={i * 60}>
                <div className="bg-surface border border-border rounded-2xl p-6 hover:border-border-2 hover:-translate-y-1 transition-all cursor-pointer flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-widest border rounded px-2 py-0.5 ${CATEGORY_COLORS[post.category] || "text-blue border-blue/30"}`}>
                      {post.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-base leading-snug mb-3 flex-1">{post.title}</h3>
                  <p className="text-sm text-text-2 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-text-3 font-mono">{post.date}</span>
                    <span className="text-xs text-text-3 font-mono">{post.readTime}</span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
