import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { projects } from "@/lib/projects";

const colors: Record<string, string> = {
  cream: "bg-[var(--cream)]",
  sky: "bg-[var(--sky)]",
  red: "bg-[var(--red)] text-white",
};

export default function ProjectsPage() {
  return (
    <SiteFrame>
      <section className="bg-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-[var(--ink)] sm:text-7xl">Selected<br className="sm:hidden" /> projects<span className="text-[var(--red)]">.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--blue)]">A place for the work, the thinking, and the details behind each build.</p>
          </div>
          <div className="mt-12 border-t-2 border-[var(--ink)]">
            {projects.map((project, index) => (
              <Link key={project.id} href={`/project/${project.id}`} className="group grid gap-4 border-b-2 border-[var(--ink)] py-6 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--red)] sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:gap-8 sm:py-8">
                <span className="font-mono text-sm font-bold text-[var(--red)]">0{index + 1}</span>
                <span className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_10rem] sm:items-center sm:gap-8">
                  <span>
                    <span className="block text-2xl font-black uppercase tracking-tight text-[var(--ink)] transition-transform group-hover:translate-x-1 sm:text-3xl">{project.title}</span>
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-[var(--blue)]">{project.description}</span>
                  </span>
                  <span className={`inline-flex w-fit border-2 border-[var(--ink)] px-3 py-1 text-[10px] font-black tracking-widest ${colors[project.color]}`}>{project.category}</span>
                </span>
                <span className="flex items-center gap-2 text-sm font-extrabold uppercase text-[var(--red)]">View project <ArrowUpRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs font-bold text-[var(--blue)]">Starter entries: replace the titles and descriptions with real project details.</p>
        </div>
      </section>
    </SiteFrame>
  );
}
