import { GitBranch as Github, Network as Linkedin, Mail, FileText } from "lucide-react";
import { site } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 border-t hairline bg-white/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:py-32">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold">Let&apos;s connect</p>
          <h2 className="max-w-xl font-serif text-5xl tracking-[-0.04em] sm:text-6xl">Have a project, role, or idea in mind?</h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-ink/60">I&apos;m always interested in conversations around hardware, systems, embedded engineering, and opportunities to build something useful.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-white transition hover:bg-gold focus:outline-none focus:ring-2 focus:ring-gold/60"><Mail size={16} /> Email me</a>
            <a href={site.resume} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink transition hover:border-gold hover:bg-gold/5 focus:outline-none focus:ring-2 focus:ring-gold/60"><FileText size={16} /> Resume</a>
          </div>
        </div>

        <form action={`mailto:${site.email}`} method="post" encType="text/plain" className="space-y-5 rounded-2xl border border-line bg-paper p-6 shadow-gold sm:p-8">
          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Name</label>
            <input id="name" name="name" required className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15" />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Email</label>
            <input id="email" name="email" type="email" required className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15" />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Message</label>
            <textarea id="message" name="message" required rows={5} className="w-full resize-none rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15" />
          </div>
          <button type="submit" className="w-full rounded-lg border border-gold bg-gold px-5 py-3 text-sm font-semibold text-white transition hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold/60">Send message</button>
        </form>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t hairline px-5 py-7 text-xs text-ink/45 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Darsh Srivastava</p>
        <div className="flex gap-4">
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-gold"><Linkedin size={17} /></a>
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-gold"><Github size={17} /></a>
        </div>
      </div>
    </section>
  );
}
