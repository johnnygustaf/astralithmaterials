import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-sm">
      <Link href="/" className="text-[10px] uppercase tracking-[0.42em] text-slate-300 transition hover:text-white">
        {siteConfig.name}
      </Link>

      <nav className="hidden items-center gap-8 md:flex">
        <Link href="/#thesis" className="text-xs uppercase tracking-[0.28em] text-slate-400 transition hover:text-white">Thesis</Link>
        <Link href="/#model" className="text-xs uppercase tracking-[0.28em] text-slate-400 transition hover:text-white">Model</Link>
        <Link href="/#focus" className="text-xs uppercase tracking-[0.28em] text-slate-400 transition hover:text-white">Focus</Link>
        <Link href="/thesis" className="text-xs uppercase tracking-[0.28em] text-slate-400 transition hover:text-white">Technical thesis</Link>
        <Link href="/#contact" className="text-xs uppercase tracking-[0.28em] text-slate-400 transition hover:text-white">Contact</Link>
      </nav>
    </header>
  );
}
