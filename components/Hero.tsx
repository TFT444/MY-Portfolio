"use client";

import { motion } from "framer-motion";
import { IconFileCv, IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { profile, heroStats } from "@/lib/data";
import Counter from "./Counter";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Hero() {
  return (
    <section id="top" className="grid-bg relative min-h-screen flex items-center pt-14">
      <span className="watermark" style={{ top: "4rem" }}>01</span>
      <div className="mx-auto max-w-6xl px-5 md:px-8 w-full relative z-10">
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="display"
        >
          <motion.span
            variants={item}
            className="block text-xl sm:text-2xl md:text-3xl mb-2 md:mb-3"
            style={{ color: "var(--muted)", letterSpacing: "0.08em" }}
          >
            HI, I&apos;M
          </motion.span>
          <motion.span variants={item} className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
            TANVIR
          </motion.span>
          <motion.span variants={item} className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
            FARHAD<span style={{ color: "var(--accent)" }}>.</span>
          </motion.span>
        </motion.h1>

        <motion.p
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-6 text-base md:text-xl"
          style={{ color: "var(--accent)" }}
        >
          {profile.title}
        </motion.p>
        <motion.p
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-1 text-xs md:text-sm uppercase tracking-wider"
          style={{ color: "var(--accent-2)" }}
        >
          OWASP OpenShield Lead Maintainer · Microsoft Certified · DevSecOps
        </motion.p>

        <motion.p
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-2xl text-sm md:text-base uppercase tracking-wider leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
            <IconFileCv size={16} /> See my CV
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.6rem" }} aria-label="GitHub">
            <IconBrandGithub size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.6rem" }} aria-label="LinkedIn">
            <IconBrandLinkedin size={16} />
          </a>
        </motion.div>

        <motion.p
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-6 text-xs"
          style={{ color: "var(--dim)" }}
        >
          Open to Cloud Security, AI Security, Security Engineering, DevSecOps, and Security Operations roles · {profile.location}
        </motion.p>

        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className="py-6 sm:pr-8"
              style={{
                borderBottom: "1px solid var(--border)",
                borderRight: i < heroStats.length - 1 ? "1px solid var(--border)" : undefined,
              }}
            >
              <div className="display text-4xl md:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider" style={{ color: "var(--dim)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
