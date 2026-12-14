import { ArrowUpRight, Bot, Globe2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-frame";

const services = [
  { number: "01", title: "AI agents", text: "AI agents designed to take on repetitive business tasks and support the way your team already works.", icon: Bot, tint: "bg-[var(--sky)]" },
  { number: "02", title: "Websites", text: "Responsive websites that explain what you do and make it easy for customers to take the next step.", icon: Globe2, tint: "bg-[var(--red)] text-white" },
];

export default function ServicesPage() {
  return (
    <SiteFrame>
      <section className="bg-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.055em] text-[var(--ink)] sm:text-7xl">Useful digital work<span className="text-[var(--red)]">.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--blue)]">I create AI agents and websites for businesses—thoughtful tools and clear experiences, made around real needs.</p>
          <div className="mt-12 border-t-2 border-[var(--ink)]">
            {services.map(({ number, title, text, icon: Icon, tint }) => (
              <article key={number} className="grid gap-5 border-b-2 border-[var(--ink)] py-7 sm:grid-cols-[4rem_1fr_1.1fr] sm:items-center sm:gap-10 sm:py-10">
                <span className="font-mono text-sm font-bold text-[var(--red)]">{number}</span>
                <div className="flex items-center gap-4">
                  <span className={`grid size-12 shrink-0 place-items-center border-2 border-[var(--ink)] ${tint} shadow-[3px_3px_0_var(--ink)]`}><Icon aria-hidden="true" size={23} strokeWidth={2.5} /></span>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-3xl">{title}</h2>
                </div>
                <p className="max-w-xl leading-relaxed text-[var(--blue)]">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-7 border-2 border-[var(--ink)] bg-[var(--blue)] p-6 text-[var(--cream)] shadow-[7px_7px_0_var(--ink)] sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[var(--sky)]">Have something in mind?</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Let’s talk about it.</h2>
              <a href="tel:+263788292400" className="mt-3 inline-block text-lg font-extrabold underline decoration-2 underline-offset-4 hover:text-[var(--sky)] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]">+263 78 829 2400</a>
            </div>
            <ButtonLink href="/contact" variant="light">Get in touch <ArrowUpRight aria-hidden="true" size={18} /></ButtonLink>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
