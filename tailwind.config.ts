"use client";
import Link from "next/link";
import { DashboardPreview } from "@/components/dashboard/DashboardPreview";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center pt-20 pb-16 px-6 overflow-hidden">
      {/* Grid BG */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, transparent 70%)" }} />
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)" }} />

      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-2 bg-surface text-xs text-text-2 mb-6 animate-fade-up">
        <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
        Now serving FMCG distributors across India
      </div>

      {/* Headline */}
      <h1
        className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] mb-5"
        style={{ animationDelay: "0.1s" }}
      >
        Intelligence Behind
        <br />
        <span className="text-gradient-brand">Distribution</span>
      </h1>

      <p className="text-lg md:text-xl text-text-2 max-w-2xl mx-auto mb-8 font-light" style={{ animationDelay: "0.2s" }}>
        StratEdge helps FMCG distributors and SME businesses unlock growth through
        modern business intelligence — Power BI dashboards, KPI tracking, and
        operational analytics.
      </p>

      <div className="flex gap-3 justify-center flex-wrap mb-14" style={{ animationDelay: "0.3s" }}>
        <Link href="/contact"
          className="px-7 py-3 rounded-lg bg-blue hover:bg-blue/80 text-white font-semibold transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue/20 text-base">
          Book a Demo →
        </Link>
        <Link href="/services"
          className="px-7 py-3 rounded-lg border border-border-2 text-text hover:border-blue hover:text-blue font-medium transition-all text-base">
          Explore Solutions
        </Link>
      </div>

      {/* Dashboard */}
      <div className="w-full max-w-4xl mx-auto" style={{ animationDelay: "0.4s" }}>
        <DashboardPreview />
      </div>
    </section>
  );
}
