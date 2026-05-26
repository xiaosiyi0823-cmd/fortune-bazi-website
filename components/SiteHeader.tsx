import Link from "next/link";
import { Compass } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-3 font-semibold text-paper">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/45 bg-paper/10 shadow-sm">
          <Compass className="h-5 w-5 text-gold" />
        </span>
        <span className="text-base tracking-wide">玄观阁</span>
      </Link>
      <nav className="flex items-center gap-1 text-sm text-paper/75 sm:gap-2">
        <Link href="/measure" className="rounded-full px-3 py-2 transition hover:bg-paper/10 hover:text-paper">
          免费测算
        </Link>
        <Link href="/report" className="rounded-full px-3 py-2 transition hover:bg-paper/10 hover:text-paper">
          完整报告
        </Link>
      </nav>
    </header>
  );
}
