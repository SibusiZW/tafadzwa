import Link from "next/link";
import Image from "next/image";

const links = [
  ["Projects", "/projects"],
  ["Services", "/services"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="border-b-2 border-[var(--ink)] bg-[var(--cream)]">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3 text-sm font-black uppercase tracking-tight focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]">
          <Image src="/ts-logo.svg" alt="" width={40} height={40} className="border-2 border-[var(--ink)] shadow-[3px_3px_0_var(--ink)] transition-transform group-hover:-rotate-6" />
          <span className="hidden sm:block">Tafadzwa Sibanda</span>
          <span className="sm:hidden">T. Sibanda</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="px-2 py-2 text-xs font-extrabold uppercase tracking-wide underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-[var(--red)] hover:decoration-[var(--red)] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)] sm:px-3 sm:text-sm">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
