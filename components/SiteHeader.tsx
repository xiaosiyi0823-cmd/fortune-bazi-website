import Link from "next/link";
import { Compass } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
      <Link href="/" className="flex items-center gap-3 font-semibold text-paper">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-paper/10">
          <Compass className="h-5 w-5 text-gold" />
        </span>
        <span>玄观阁</span>
      </Link>
      <nav className="flex items-center gap-3 text-sm text-paper/75">
        <Link href="/measure" className="rounded-full px-3 py-2 hover:bg-paper/10">
          免费测算
        </Link>
        <Link href="/report" className="rounded-full px-3 py-2 hover:bg-paper/10">
          完整报告
        </Link>
      </nav>
    </header>
  );
}
