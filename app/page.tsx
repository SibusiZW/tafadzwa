import Image from "next/image";
import { ArrowDown, ArrowUpRight, Bot, Code2, Sparkles } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-frame";

export default function Home() {
  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--red)]">
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-16">
          <div className="relative z-10">
            <p className="mb-6 inline-flex items-center gap-2 border-2 border-[var(--ink)] bg-[var(--cream)] px-3 py-2 text-xs font-black uppercase tracking-widest text-[var(--ink)] shadow-[3px_3px_0_var(--ink)]">
              <span className="size-2.5 rounded-full bg-[var(--sky)] ring-2 ring-[var(--ink)]" />
              Building for what’s next
            </p>
            <h1 className="max-w-4xl text-[clamp(3.7rem,10vw,8.2rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-[var(--cream)] [text-wrap:balance]">
              Tafadzwa<br />Sibanda<span className="text-[var(--ink)]">.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg font-semibold leading-relaxed text-white sm:text-xl">
              I create AI agents and websites that help businesses do more with less friction.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="dark" disabled aria-describedby="resume-note">Download Resume <ArrowDown aria-hidden="true" size={18} /></Button>
              <ButtonLink href="/projects" variant="light">See my work <ArrowUpRight aria-hidden="true" size={18} /></ButtonLink>
            </div>
            <p id="resume-note" className="mt-4 max-w-sm text-xs font-bold text-white">Resume file coming soon. The download button will work once it’s added.</p>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:justify-self-end">
            <div className="absolute -right-3 -top-3 z-10 grid size-16 place-items-center border-2 border-[var(--ink)] bg-[var(--sky)] text-[var(--ink)] shadow-[4px_4px_0_var(--ink)] sm:-right-5 sm:-top-5 sm:size-20" aria-hidden="true">
              <Sparkles size={28} strokeWidth={2.5} />
            </div>
            <div className="overflow-hidden border-[3px] border-[var(--ink)] bg-[var(--cream)] shadow-[10px_10px_0_var(--ink)] sm:shadow-[14px_14px_0_var(--ink)]">
              <Image src="/me.png" alt="Portrait of Tafadzwa Sibanda" width={900} height={1100} priority className="aspect-[4/5] w-full object-cover" />
              <div className="flex items-center justify-between border-t-[3px] border-[var(--ink)] px-4 py-3 text-xs font-black uppercase tracking-widest text-[var(--ink)] sm:px-5">
                <span>Ideas into action</span><span>TS / 01</span>
              </div>
            </div>
            <div className="absolute -bottom-10 -left-8 hidden -rotate-6 border-2 border-[var(--ink)] bg-[var(--blue)] px-4 py-3 text-sm font-black uppercase tracking-wide text-[var(--cream)] shadow-[4px_4px_0_var(--ink)] sm:block">Made with purpose</div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream)]">
        <div className="mx-auto grid max-w-7xl gap-0 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[0.75fr_1.25fr] md:gap-14">
          <h2 className="max-w-sm text-4xl font-black uppercase leading-[0.92] tracking-tight text-[var(--ink)] sm:text-5xl">Good work should make things easier.</h2>
          <div className="mt-8 grid gap-7 md:mt-0 sm:grid-cols-2">
            <div className="border-t-2 border-[var(--ink)] pt-5">
              <Bot aria-hidden="true" className="mb-4 text-[var(--red)]" size={30} strokeWidth={2.5} />
              <h3 className="text-xl font-black uppercase text-[var(--ink)]">AI agents</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-[var(--blue)]">Practical AI agents built around the real work your business needs to get done.</p>
            </div>
            <div className="border-t-2 border-[var(--ink)] pt-5">
              <Code2 aria-hidden="true" className="mb-4 text-[var(--red)]" size={30} strokeWidth={2.5} />
              <h3 className="text-xl font-black uppercase text-[var(--ink)]">Websites</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-[var(--blue)]">Clear, responsive websites that give your business a useful place on the web.</p>
            </div>
            <div className="sm:col-span-2 sm:pt-2"><ButtonLink href="/services" variant="secondary">Explore services <ArrowUpRight aria-hidden="true" size={17} /></ButtonLink></div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
