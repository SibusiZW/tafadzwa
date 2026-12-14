import { ArrowUpRight, Phone } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { GitHubMark, InstagramMark, LinkedInMark } from "@/components/social-icons";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/YOUR_USERNAME", handle: "@YOUR_USERNAME", icon: InstagramMark },
  { label: "LinkedIn", href: "https://linkedin.com/in/YOUR_USERNAME", handle: "linkedin.com/in/YOUR_USERNAME", icon: LinkedInMark },
  { label: "GitHub", href: "https://github.com/YOUR_USERNAME", handle: "github.com/YOUR_USERNAME", icon: GitHubMark },
];

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="bg-[var(--red)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div className="text-[var(--cream)]">
            <h1 className="max-w-3xl text-6xl font-black uppercase leading-[0.85] tracking-[-0.06em] sm:text-8xl">Let’s make it happen<span className="text-[var(--ink)]">.</span></h1>
            <p className="mt-7 max-w-lg text-lg font-semibold leading-relaxed text-white">Have a website or AI agent in mind? Reach out and tell me what you’re working on.</p>
            <a href="tel:+263788292400" className="mt-8 inline-flex items-center gap-3 border-2 border-[var(--ink)] bg-[var(--cream)] px-4 py-3 font-extrabold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]"><Phone aria-hidden="true" size={19} /> +263 78 829 2400</a>
          </div>
          <div className="self-center border-2 border-[var(--ink)] bg-[var(--cream)] p-5 shadow-[7px_7px_0_var(--ink)] sm:p-7">
            <h2 className="text-xl font-black uppercase text-[var(--ink)]">Find me online</h2>
            <ul className="mt-4">
              {socialLinks.map(({ label, href, handle, icon: Icon }) => (
                <li key={label} className="border-t-2 border-[var(--ink)]">
                  <a href={href} target="_blank" rel="noreferrer" className="group flex min-h-20 items-center justify-between gap-4 py-4 focus-visible:outline-4 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--red)]">
                    <span className="flex items-center gap-4"><span className="grid size-11 place-items-center border-2 border-[var(--ink)] bg-[var(--sky)] text-[var(--ink)] transition-transform group-hover:-rotate-6"><Icon className="size-[21px]" /></span><span><span className="block font-black uppercase text-[var(--ink)]">{label}</span><span className="mt-1 block text-xs font-semibold text-[var(--blue)]">{handle}</span></span></span>
                    <ArrowUpRight aria-hidden="true" size={20} className="shrink-0 text-[var(--red)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t-2 border-[var(--ink)] pt-4 text-xs font-bold leading-relaxed text-[var(--blue)]">Social profile addresses are placeholders. Replace YOUR_USERNAME with the correct account name.</p>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
