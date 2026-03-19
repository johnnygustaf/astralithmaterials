import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-[10px] uppercase tracking-[0.4em] text-slate-500">{siteConfig.name}</div>
        <div className="text-sm text-slate-400">Premium crystals beyond gravity.</div>
      </div>
    </footer>
  );
}
