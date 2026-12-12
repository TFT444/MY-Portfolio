"use client";

import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { profile } from "@/lib/data";

export default function Nav() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(10,10,10,0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8 h-14 flex items-center justify-between">
        <a href="#top" className="marker text-sm tracking-widest shrink-0" style={{ color: "var(--text)" }}>
          {profile.handle}
        </a>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="opacity-70 hover:opacity-100 transition-opacity">
              <IconBrandGithub size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="opacity-70 hover:opacity-100 transition-opacity">
              <IconBrandLinkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="opacity-70 hover:opacity-100 transition-opacity">
              <IconMail size={18} />
            </a>
          </div>
          <a href="#contact" className="btn whitespace-nowrap shrink-0" style={{ padding: "0.45rem 0.9rem" }}>
            [ Contact ]
          </a>
        </div>
      </div>
    </header>
  );
}
