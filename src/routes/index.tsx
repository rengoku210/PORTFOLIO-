import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Github, Loader2, Mail, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { submitContact } from "@/lib/api/contact.functions";
import { Preloader } from "@/components/portfolio/Preloader";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { Cursor } from "@/components/portfolio/Cursor";
import { WordRotator } from "@/components/portfolio/WordRotator";
import { RevealWords, FadeIn } from "@/components/portfolio/Reveal";
import { MagneticButton } from "@/components/portfolio/MagneticButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "thebuilddistrict — Full Stack Developer" },
      { name: "description", content: "I build modern web experiences with performance, design, and interaction at the core." },
      { property: "og:title", content: "thebuilddistrict — Full Stack Developer" },
      { property: "og:description", content: "Performance, design, and interaction at the core." },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const CONTACT = {
  email: "rammodhvadiya210@gmail.com",
  github: "https://github.com/rengoku210",
  githubHandle: "@rengoku210",
};

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ─────────────────────────── HEADER ─────────────────────────── */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          thebuilddistrict<span className="text-[color:var(--green-dark)]">.</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative text-xs uppercase tracking-[0.22em] text-foreground/70 transition-colors hover:text-foreground"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--green-dark)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-background/60 backdrop-blur md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <a
          href="#contact"
          className="hidden rounded-full bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-background btn-fill md:inline-flex"
        >
          Let's talk
        </a>
      </header>
      <NavOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function NavOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <motion.div
      initial={false}
      animate={{ x: open ? 0 : "100%" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[1001] flex flex-col bg-foreground p-8 text-background"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-lg">thebuilddistrict.</span>
        <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-background/20">
          <X className="h-5 w-5" />
        </button>
      </div>
      <ul className="mt-auto flex flex-col gap-4">
        {NAV.map((n, i) => (
          <li key={n.href} className="overflow-hidden">
            <motion.a
              href={n.href}
              onClick={onClose}
              initial={{ y: "110%" }}
              animate={{ y: open ? 0 : "110%" }}
              transition={{ duration: 0.6, delay: open ? 0.2 + i * 0.07 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="block font-display text-5xl uppercase tracking-tight hover:text-[color:var(--green)]"
            >
              {n.label}
            </motion.a>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex gap-6 text-xs uppercase tracking-[0.3em] text-background/60">
        <a href={`mailto:${CONTACT.email}`}>Email</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── HERO ─────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-24">
      {/* Backdrop holos */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }}
        className="pointer-events-none absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl"
      >
        <div className="h-full w-full rounded-full bg-gradient-brand" />
      </motion.div>
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 120]) }}
        className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
      >
        <div className="h-full w-full rounded-full bg-gradient-brand" />
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--green-dark)] shadow-[0_0_20px_var(--green)]" />
          Available for select projects · 2026
        </motion.div>

        <h1
          style={{
            fontSize: "clamp(2.75rem, 10vw, 10rem)",
            maxWidth: "100%",
            wordBreak: "normal",
            textWrap: "balance",
          }}
          className="max-w-full overflow-x-hidden font-display font-bold uppercase leading-[0.9] tracking-[-0.04em]"
        >
            <motion.span
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              The Build District
            </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.95, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 block"
          >
            <WordRotator
              words={["Full Stack", "Developer", "Creative", "Engineer", "Problem Solver"]}
            />
          </motion.span>
        </h1>

        <div className="mt-12 grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-lg leading-relaxed text-foreground/70 md:text-xl"
          >
            I build modern web experiences with{" "}
            <span className="text-foreground">performance, design, and interaction</span> at the core.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 md:justify-end"
          >
            <MagneticButton href="#projects" variant="filled">
              View projects <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              Contact me
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────── MARQUEE ─────────────────────────── */
function Marquee() {
  const items = [
    "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
    "Design Systems", "Motion", "Tailwind", "Three.js", "Performance",
  ];
  return (
    <section className="border-y border-foreground/10 bg-foreground py-6 text-background overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        className="flex w-max gap-12 whitespace-nowrap font-display text-2xl uppercase tracking-tight md:text-3xl"
      >
        {[...items, ...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-12">
            {s}
            <span className="text-[color:var(--green)]">●</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}

/* ─────────────────────────── ABOUT ─────────────────────────── */
function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50">
            <span className="h-px w-12 bg-foreground/30" /> 01 · About
          </div>
        </FadeIn>
        <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
          <RevealWords text="A developer obsessed with the seams between" />
          <br />
          <span className="text-gradient-brand">
            <RevealWords text="engineering and craft." />
          </span>
        </h2>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/70">
              <p>
                I'm thebuilddistrict — a full stack developer who treats every product surface as a conversation
                with the user. Code is the medium; motion, hierarchy and feedback are the language.
              </p>
              <p>
                I ship interfaces that are fast under load, accessible by default, and quietly
                delightful — the kind of details people don't notice, but always remember.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10">
              {[
                { k: "5+", v: "Years building" },
                { k: "40+", v: "Shipped projects" },
                { k: "12", v: "Open source repos" },
                { k: "∞", v: "Cups of coffee" },
              ].map((s) => (
                <div key={s.v} className="bg-background p-6">
                  <div className="font-display text-4xl font-bold text-[color:var(--green-dark)]">
                    {s.k}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.2em] text-foreground/50">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── SKILLS ─────────────────────────── */
const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Cursor", "Figma", "Docker"] },
];

function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50">
            <span className="h-px w-12 bg-foreground/30" /> 02 · Stack
          </div>
        </FadeIn>
        <h2 className="mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl">
          <RevealWords text="The toolkit." />
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {SKILLS.map((s, gi) => (
            <FadeIn key={s.group} delay={gi * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-foreground/10 bg-card p-8 shadow-[var(--shadow-card)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100" />
                <div className="font-display text-xs uppercase tracking-[0.3em] text-[color:var(--green-dark)]">
                  /{s.group}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-foreground/15 bg-background px-4 py-2 text-sm transition-colors group-hover:border-[color:var(--green-dark)]/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── PROJECTS ─────────────────────────── */
const PROJECTS = [
  {
    name: "Vault Skins 2.0",
    tag: "Gaming Marketplace",
    url: "https://vault-skins-2-0.vercel.app/",
    desc: "A modern gaming skin marketplace focused on premium UI, smooth browsing, responsive layouts, and a polished user experience. Designed to provide a fast and engaging platform for discovering and showcasing virtual gaming assets.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    name: "Mystery Island",
    tag: "Discord Community Landing Page",
    url: "https://mysteryisland.fun/",
    desc: "A custom Discord server landing page built to attract new members, showcase community features, and create a strong first impression through modern visuals, animations, and conversion-focused design.",
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
  {
    name: "OWO Paradise",
    tag: "Discord Server Website",
    url: "https://owo-paradise.vercel.app/",
    desc: "A dedicated community website designed for a Discord server. Features engaging visuals, community-focused sections, server information, and a responsive experience optimized for desktop and mobile users.",
    stack: ["React", "Tailwind CSS", "Animations", "Vercel"],
  },
  {
    name: "RPA Comunicacion",
    tag: "Business Website",
    url: "https://rpacomunicacion.com/",
    desc: "A professional business website focused on branding, communication, and digital presence. Built with modern web technologies and optimized for performance, responsiveness, and user engagement.",
    stack: ["React", "Tailwind CSS", "Modern UI", "Performance Optimization"],
  },
];

function Projects() {
  return (
    <section id="projects" className="relative bg-foreground px-6 py-32 text-background md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-background/50">
            <span className="h-px w-12 bg-background/30" /> 03 · Selected work
          </div>
        </FadeIn>
        <h2 className="mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl">
          <RevealWords text="Things I've built recently." />
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [25, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 1]);
  return (
    <motion.div
      ref={ref}
      style={{ rotateX, opacity, transformPerspective: 1200 }}
      className="group relative overflow-hidden rounded-3xl border border-background/10 bg-background/[0.04] p-8 backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" />
      </div>
      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-background/40">
              /{String(i + 1).padStart(2, "0")} · {p.tag}
            </div>
            <h3 className="mt-4 font-display text-3xl font-bold md:text-4xl">{p.name}</h3>
          </div>
          <motion.a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${p.name}`}
            whileHover={{ rotate: 45, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-background/20 group-hover:border-[color:var(--green)] group-hover:text-[color:var(--green)]"
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.a>
        </div>
        <p className="mt-6 max-w-md text-background/70">{p.desc}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-background/15 px-3 py-1 text-xs text-background/70">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-8 flex gap-3">
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--green)] px-5 py-2.5 text-xs uppercase tracking-[0.22em] font-medium text-foreground"
          >
            Visit site <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── EXPERIENCE ─────────────────────────── */
const TIMELINE = [
  {
    year: "2024 — Present",
    role: "Freelance Full Stack Developer",
    desc: "Partnering with founders and small product teams to ship realtime dashboards, storefronts, and design systems.",
  },
  {
    year: "2022 — 2024",
    role: "Personal Projects",
    desc: "Built and launched four side products exploring motion-first interfaces, edge runtimes, and AI tooling.",
  },
  {
    year: "2021 — Now",
    role: "Open Source Contributor",
    desc: "Maintainer of a Radix-based component library; regular contributor to React, Tailwind and animation ecosystems.",
  },
];

function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="experience" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50">
            <span className="h-px w-12 bg-foreground/30" /> 04 · Experience
          </div>
        </FadeIn>
        <h2 className="mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl">
          <RevealWords text="A short timeline." />
        </h2>
        <div ref={ref} className="relative pl-10 md:pl-16">
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-2 top-0 h-full w-px origin-top bg-gradient-brand md:left-6"
          />
          <div className="space-y-16">
            {TIMELINE.map((t, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="relative">
                  <span className="absolute -left-[2.4rem] top-2 h-3 w-3 rounded-full bg-[color:var(--green-dark)] shadow-[0_0_0_6px_rgba(0,205,35,0.15)] md:-left-[3.6rem]" />
                  <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">{t.year}</div>
                  <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">{t.role}</h3>
                  <p className="mt-3 max-w-xl text-foreground/70">{t.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── CONTACT ─────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-30 blur-[160px]" />
      </div>
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50">
            <span className="h-px w-12 bg-foreground/30" /> 05 · Contact
          </div>
        </FadeIn>
        <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
          <RevealWords text="Have an idea?" />
          <br />
          <span className="text-gradient-brand">
            <RevealWords text="Let's build it." />
          </span>
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <FadeIn delay={0.1}>
            <div className="space-y-6">
              <ContactRow icon={<Mail className="h-5 w-5" />} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
              <ContactRow icon={<Github className="h-5 w-5" />} label="GitHub" value={CONTACT.githubHandle} href={CONTACT.github} />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-center justify-between rounded-2xl border border-foreground/10 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-[color:var(--green-dark)]/40 hover:shadow-[var(--shadow-glow)]"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-[color:var(--green)] group-hover:text-foreground">
          {icon}
        </span>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">{label}</div>
          <div className="font-display text-lg">{value}</div>
        </div>
      </div>
      <ArrowUpRight className="h-5 w-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
    </a>
  );
}

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof values) => (v: string) =>
    setValues((prev) => ({ ...prev, [key]: v }));

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    // Client-side validation (the server re-validates as the source of truth).
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    if (!name || !email || !message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!emailValid) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      await submitContact({ data: { name, email, message } });
      toast.success("Message sent successfully. I'll get back to you soon.");
      setValues({ name: "", email: "", message: "" });
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-3xl border border-foreground/15 bg-background/40 p-8 backdrop-blur-xl"
    >
      <Field label="Your name" value={values.name} onChange={set("name")} disabled={submitting} />
      <Field label="Email" type="email" value={values.email} onChange={set("email")} disabled={submitting} />
      <Field
        label="Tell me about your project"
        textarea
        value={values.message}
        onChange={set("message")}
        disabled={submitting}
      />
      <MagneticButton variant="filled" type="submit" disabled={submitting}>
        {submitting ? (
          <>
            Sending <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Send message <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </MagneticButton>
    </form>
  );
}

function Field({
  label,
  type = "text",
  textarea,
  value,
  onChange,
  disabled,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  return (
    <label className="relative block">
      <span
        className={`pointer-events-none absolute left-4 text-sm uppercase tracking-[0.18em] transition-all duration-300 ${
          active ? "top-1 text-[10px] text-[color:var(--green-dark)]" : "top-4 text-foreground/50"
        }`}
      >
        {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          disabled={disabled}
          rows={4}
          className="w-full resize-none rounded-xl border border-foreground/15 bg-background/60 px-4 pb-3 pt-6 outline-none transition-colors focus:border-[color:var(--green-dark)] disabled:opacity-60"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          disabled={disabled}
          className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 pb-3 pt-6 outline-none transition-colors focus:border-[color:var(--green-dark)] disabled:opacity-60"
        />
      )}
    </label>
  );
}

/* ─────────────────────────── FOOTER ─────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-background px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-xs uppercase tracking-[0.25em] text-foreground/50 md:flex-row">
        <div>© 2026 The Build District · Crafted with care.</div>
        <div className="flex items-center gap-6">
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground">Email</a>
        </div>
        <a
          href="#top"
          className="rounded-full border border-foreground/15 px-4 py-2 transition-colors hover:border-foreground/40"
        >
          ↑ Back to top
        </a>
      </div>
    </footer>
  );
}
