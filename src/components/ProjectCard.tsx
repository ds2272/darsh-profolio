import { ArrowUpRight, GitBranch as Github } from "lucide-react";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex min-h-[390px] flex-col justify-between border-t border-line py-7 transition-colors hover:border-gold">
      <div>
        <div className="mb-8 flex items-start justify-between gap-4">
          <span className="font-mono text-xs tracking-[0.18em] text-gold">{project.number}</span>
          <div className="flex gap-2 opacity-70 transition group-hover:opacity-100">
            {project.github && project.github !== "coming-soon" ? <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`} className="rounded-full p-2 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-gold/60">
              <Github size={17} strokeWidth={1.5} />
            </a> : null}
            <a href={project.demo} target={project.demo === "#" ? undefined : "_blank"} rel={project.demo === "#" ? undefined : "noreferrer"} aria-label={`${project.title} live demo`} className="rounded-full p-2 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-gold/60">
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
        <h3 className="font-serif text-3xl leading-tight tracking-[-0.03em]">{project.title}</h3>
        <p className="mt-5 max-w-xl text-sm leading-7 text-ink/62">{project.description}</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {project.stack.map((tag) => <span key={tag} className="rounded-full border border-gold/35 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/65">{tag}</span>)}
      </div>
    </article>
  );
}
