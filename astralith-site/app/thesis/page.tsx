import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundGrid } from "@/components/background-grid";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Technical Thesis | ${siteConfig.name}`,
  description: "Astralith's core thesis for microgravity-grown premium semiconductor crystals."
};

export default function ThesisPage() {
  return (
    <main className="min-h-screen bg-[#05070C] text-slate-100">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-5xl px-6 py-6 lg:px-10">
        <SiteHeader />

        <section className="py-20 md:py-28">
          <SectionLabel>Technical Thesis</SectionLabel>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.05em] text-white md:text-6xl">
            Why Astralith exists.
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-300">
            {siteConfig.thesis}
          </p>
        </section>

        <section className="border-t border-white/10 py-16 md:py-20">
          <div className="space-y-8 text-base leading-8 text-slate-300 md:text-lg md:leading-9">
            <p>
              Some semiconductor materials are still constrained not by device design, but by the physics of how they are grown. On Earth, gravity-driven convection and related transport effects can destabilize growth conditions, reduce compositional uniformity, and increase defect burden in selected crystal systems.
            </p>
            <p>
              Astralith is built on the belief that microgravity can offer a better growth environment for those materials. By using orbit as a manufacturing condition rather than a spectacle, Astralith seeks to produce better starting material for applications where crystal quality directly influences performance.
            </p>
            <p>
              Our approach is to identify high-value, defect-sensitive semiconductor materials, develop purpose-built growth systems for microgravity, return the resulting material to Earth, and qualify it for demanding use cases in sensing, defense, aerospace, and advanced electronics.
            </p>
            <p>
              Astralith is focused on turning microgravity from a scientific curiosity into a repeatable materials advantage.
            </p>
          </div>

          <div className="mt-12 rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
            <SectionLabel>Operating Line</SectionLabel>
            <p className="mt-4 text-2xl font-medium leading-10 tracking-[-0.03em] text-white">
              We grow, return, characterize, and qualify premium semiconductor material for demanding applications.
            </p>
          </div>

          <div className="mt-10">
            <Link href="/" className="inline-flex rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
              Back to launch page
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
