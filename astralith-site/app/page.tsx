import Link from "next/link";
import { BackgroundGrid } from "@/components/background-grid";
import { Pill } from "@/components/pill";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { applications, processSteps, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#05070C] text-slate-100">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-7xl px-6 py-6 lg:px-10">
        <SiteHeader />

        <section id="top" className="flex min-h-[80vh] items-center py-20 md:py-28">
          <div className="grid w-full gap-12 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.42em] text-slate-300">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                {siteConfig.heroLabel}
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.93] tracking-[-0.05em] text-white md:text-7xl xl:text-[6.4rem]">
                Premium
                <br />
                semiconductor
                <br />
                crystals
                <br />
                beyond gravity.
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Astralith Materials develops premium semiconductor crystals in microgravity for performance-critical sensing, defense, aerospace, and advanced electronics.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${siteConfig.partnerEmail}?subject=Astralith%20Partner%20Briefing`} className="rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 hover:scale-[1.02]">
                  Request partner briefing
                </a>
                <Link href="/thesis" className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
                  Read thesis
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm shadow-glow">
                <SectionLabel>Thesis</SectionLabel>
                <p className="mt-4 text-xl leading-9 tracking-[-0.02em] text-white md:text-2xl md:leading-10">
                  {siteConfig.thesis}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <SectionLabel>Wedge</SectionLabel>
                  <div className="mt-3 text-sm leading-7 text-slate-200">Defect-sensitive III-V crystals</div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <SectionLabel>Positioning</SectionLabel>
                  <div className="mt-3 text-sm leading-7 text-slate-200">A materials company first. A space company second.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="thesis" className="border-t border-white/10 py-16 md:py-24">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionLabel>01 / Thesis</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl">
                Earth is not an ideal place to grow every crystal.
              </h2>
            </div>
            <div className="max-w-3xl space-y-6 text-base leading-8 text-slate-300">
              <p>
                Some of the most valuable semiconductor materials are still constrained by terrestrial growth physics. Gravity-driven convection, segregation, and interface instability can limit uniformity, increase defects, and reduce usable material volume.
              </p>
              <p>
                Astralith treats microgravity as a manufacturing condition. We develop crystal-growth systems for orbit, return the resulting material to Earth, and qualify it for applications where crystal quality directly affects performance.
              </p>
            </div>
          </div>
        </section>

        <section id="model" className="border-t border-white/10 py-16 md:py-24">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionLabel>02 / Model</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl">
                Grow. Return. Characterize. Qualify.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {processSteps.map((step) => (
                <div key={step.id} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                  <SectionLabel>{step.id}</SectionLabel>
                  <div className="mt-4 text-xl font-medium leading-8 tracking-[-0.02em] text-white">{step.title}</div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="focus" className="border-t border-white/10 py-16 md:py-24">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionLabel>03 / Focus</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl">
                Built for performance-critical markets.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {applications.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-16 md:py-24">
          <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 md:p-12">
            <div className="max-w-3xl">
              <SectionLabel>04 / Contact</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl">
                Partner with Astralith.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                We are seeking strategic partners across specialty semiconductors, sensing, defense, aerospace, orbital logistics, crystal growth, and advanced metrology.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${siteConfig.partnerEmail}?subject=Astralith%20Partner%20Briefing`} className="rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 hover:scale-[1.02]">
                  Request partner briefing
                </a>
                <a href={`mailto:${siteConfig.contactEmail}?subject=Astralith%20Inquiry`} className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
                  Contact Astralith
                </a>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
