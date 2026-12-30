import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
      <Link href="/"><Logo /></Link>
      <nav aria-label="Main" className="flex w-full gap-5 overflow-x-auto text-sm sm:w-auto">
        {site.nav.map(([label, href]) => <Link key={label} href={href} className="hover:text-wine">{label}</Link>)}
      </nav>
    </header>
  );
}
