import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { ButtonLink } from "@/components/ui/button";
import { GitHubMark } from "@/components/social-icons";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ projectId: id }));
}

export default async function ProjectPage({ params }: PageProps<"/project/[projectId]">) {
  const { projectId } = await params;
  const project = projects.find(({ id }) => id === projectId);
  if (!project) notFound();

  return (
    <SiteFrame>
      <article className="bg-[var(--cream)]">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-extrabold uppercase text-[var(--blue)] underline decoration-2 underline-offset-4 hover:text-[var(--red)] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]"><ArrowLeft aria-hidden="true" size={17} /> All projects</Link>
          <div className="mt-12 border-2 border-[var(--ink)] bg-[var(--sky)] p-6 shadow-[7px_7px_0_var(--ink)] sm:p-12">
            <span className="inline-flex border-2 border-[var(--ink)] bg-[var(--cream)] px-3 py-1 text-xs font-black uppercase tracking-widest text-[var(--ink)]">{project.category}</span>
            <h1 className="mt-7 max-w-4xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-[var(--ink)] sm:text-7xl">{project.title}<span className="text-[var(--red)]">.</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--blue)]">{project.description}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="https://github.com/YOUR_USERNAME/YOUR_REPOSITORY" target="_blank" rel="noreferrer" variant="dark"><GitHubMark className="size-[18px]" /> GitHub repository <ArrowUpRight aria-hidden="true" size={16} /></ButtonLink>
            </div>
            <p className="mt-5 text-xs font-bold text-[var(--blue)]">Placeholder repository link. Replace the URL with this project’s GitHub repository.</p>
          </div>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-[var(--blue)]">Add the project story here: the challenge, your approach, the tools you used, and what changed as a result.</p>
        </div>
      </article>
    </SiteFrame>
  );
}
