import { profile } from "@/lib/data";
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconMapPin } from "@tabler/icons-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="grid-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading index="08" kicker="SECTION_08" title="Reach Out" />

        <Reveal>
          <p className="max-w-2xl text-sm md:text-base leading-relaxed mb-10" style={{ color: "var(--muted)" }}>
            Open to graduate schemes and junior security roles. If you&apos;re hiring in cloud
            security, detection engineering, or AI security, let&apos;s talk.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${profile.email}`} className="btn btn-accent">
              <IconMail size={16} /> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">
              <IconBrandGithub size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
              <IconBrandLinkedin size={16} /> LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-12 max-w-2xl text-sm md:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Thank you for taking the time to look through my portfolio. I truly
            appreciate it.
            <br />
            <span style={{ color: "var(--accent-2)" }}>Kind regards, {profile.name}.</span>
          </p>
        </Reveal>

        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span className="text-xs flex items-center gap-2" style={{ color: "var(--dim)" }}>
            <IconMapPin size={14} /> {profile.location}
          </span>
          <span className="text-xs" style={{ color: "var(--dim)" }}>
            © 2026 {profile.name} · built with Next.js
          </span>
        </div>
      </div>
    </section>
  );
}
