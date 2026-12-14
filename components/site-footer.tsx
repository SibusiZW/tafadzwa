import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[var(--ink)] bg-[var(--blue)] text-[var(--cream)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs font-bold sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© Tafadzwa Sibanda</p>
        <Link href="/contact" className="w-fit underline decoration-2 underline-offset-4 hover:text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]">Let’s build something useful ↗</Link>
      </div>
    </footer>
  );
}
