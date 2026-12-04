import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, CheckCircle, AlertCircle, ArrowRight, ArrowUpRight, Hammer, Sparkles, Music2 } from "lucide-react";
import profilePhoto from "@assets/profile-photo-C9nmBW5u_1782931675382.jpg";
import { useState } from "react";

/* ── Content ─────────────────────────────────────────────────────── */

const SOUNDCLOUD_URL = "https://soundcloud.com/dariusofficial";

const stats = [
  { value: "10+", label: "years putting technology into production" },
  { value: "100+", label: "client workshops led" },
  { value: "10x", label: "weekly ad investment growth for Prenuvo" },
  { value: "300+", label: "employees trained in one session" },
];

const capabilities = [
  {
    title: "Enterprise integrations",
    body: "Server-side event pipelines, API integrations and data syncs for brands like Men's Wearhouse, Reformation and SKIMS.",
  },
  {
    title: "Launches with measurable results",
    body: "The Samsung Galaxy S22, the Disney+ Andor premiere and Amazon's Black Friday 2022 campaign. Every one beat its ROAS and CPA goals.",
  },
  {
    title: "Teaching the hard parts",
    body: "100+ client workshops, an in-person training for 300+ TikTok employees, and the onboarding docs my teammates actually used.",
  },
];

const projects = [
  {
    name: "Creative Suitability Scorer",
    body: "Uses the Claude Vision API to score ad creative before it runs.",
    stack: "Claude Vision · Next.js · Vercel",
    href: "https://github.com/HeidiW/creative-suitability-scorer",
  },
  {
    name: "Attribution Reconciliation Diagnostic",
    body: "Uses the live Claude API to explain why ad-platform numbers and your own numbers disagree.",
    stack: "Claude API · Next.js · Vercel",
  },
  {
    name: "Podcast → Plan",
    body: "Turns a YouTube podcast episode into a linked action plan in Notion.",
    stack: "Next.js · Notion API · Vercel",
  },
  {
    name: "Multi-agent research workflow",
    body: "An orchestrator with guardrails, parallel source agents and a synthesis agent that tracks what changed between runs.",
    stack: "n8n · agentic AI",
  },
];

/* ── Contact form ────────────────────────────────────────────────── */

type FormStatus = "idle" | "sending" | "success" | "error";

const inputClass =
  "bg-white/[0.03] border border-white/15 focus:border-primary outline-none px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors disabled:opacity-50 rounded-md";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  const locked = status === "sending" || status === "success";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" data-testid="contact-form">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</span>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            placeholder="Your name"
            disabled={locked}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</span>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={200}
            placeholder="you@example.com"
            disabled={locked}
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Message</span>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          maxLength={5000}
          rows={5}
          placeholder="Hiring, investing in JobsOxo, or just saying hello?"
          disabled={locked}
          className={`${inputClass} resize-none`}
        />
      </label>

      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 border border-primary/50 bg-primary/10 px-4 py-3 rounded-md"
          data-testid="contact-success"
        >
          <CheckCircle className="w-4 h-4 shrink-0 text-primary" />
          <span>Thanks, your message is on its way. I'll be in touch soon.</span>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 border border-destructive bg-destructive/10 px-4 py-3 text-destructive rounded-md"
          data-testid="contact-error"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </motion.div>
      )}

      <button
        type="submit"
        disabled={locked}
        className="self-start flex items-center gap-3 bg-accent text-accent-foreground px-7 py-3 font-bold uppercase tracking-wider text-sm rounded-full hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed group"
        data-testid="contact-submit"
      >
        {status === "sending" ? "Sending…" : status === "success" ? "Sent" : "Send message"}
        <Send className="w-4 h-4 group-hover:translate-x-1 group-disabled:translate-x-0 transition-transform" />
      </button>
    </form>
  );
}

/* ── Layout helpers ──────────────────────────────────────────────── */

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.25em] text-accent ${className}`}>{children}</p>
  );
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className="flex flex-col gap-3"
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[0.95]">{children}</h2>
    </motion.div>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Page ────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <div className="min-h-screen w-full relative selection:bg-accent selection:text-accent-foreground">
      {/* Stage lights: teal and amber glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-48 w-[38rem] h-[38rem] rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute -bottom-56 left-1/4 w-[36rem] h-[36rem] rounded-full bg-primary/10 blur-[140px]" />
      </div>

      {/* Nav */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
        <a href="#top" className="font-bold text-foreground">HWF</a>
        <nav className="flex gap-5 md:gap-8 text-muted-foreground">
          <a href="#jobsoxo" className="hover:text-accent transition-colors">JobsOxo</a>
          <a href="#work" className="hover:text-accent transition-colors hidden sm:inline">Work</a>
          <a href="#built" className="hover:text-accent transition-colors hidden sm:inline">Built</a>
          <a href="#off-the-clock" className="hover:text-accent transition-colors hidden md:inline">Off the clock</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </nav>
      </header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col gap-32 md:gap-40 pb-16">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="pt-16 md:pt-24 grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-end" data-testid="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-7"
          >
            <Eyebrow>Brooklyn, NY · Solutions · Strategy · Agentic AI</Eyebrow>

            <h1 className="text-[clamp(2.6rem,10.5vw,7.5rem)] md:text-[clamp(3rem,7.6vw,7.5rem)] font-black uppercase tracking-tighter leading-[0.85]" data-testid="hero-name">
              Heidi<br />
              <span className="whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Williams&#8209;Foy</span>
            </h1>

            <p className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl" data-testid="hero-tagline">
              I have a lot of ideas, and I build them.
            </p>

            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
              Ten years at TikTok, Reddit and JW Player putting ad tech, data and APIs into production for brands
              like Samsung, Disney+ and Men's Wearhouse. Now I'm building JobsOxo, an AI-native back office for
              small construction businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <a
                href="#jobsoxo"
                className="flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3 font-bold uppercase tracking-wider text-sm rounded-full hover:brightness-110 transition"
              >
                See JobsOxo <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 border border-white/25 px-7 py-3 font-bold uppercase tracking-wider text-sm rounded-full hover:border-primary hover:text-primary transition"
              >
                Get in touch
              </a>
              <div className="flex gap-2 ml-1" data-testid="hero-socials">
                <a href="https://github.com/HeidiW" target="_blank" rel="noreferrer" aria-label="GitHub"
                  className="p-3 rounded-full border border-white/15 hover:border-primary hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/heidiwilliamsfoy/" target="_blank" rel="noreferrer" aria-label="LinkedIn"
                  className="p-3 rounded-full border border-white/15 hover:border-primary hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-64 md:w-80 mx-auto md:mx-0"
            data-testid="hero-photo-container"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/60 via-transparent to-accent/60 blur-xl opacity-70" />
            <img
              src={profilePhoto}
              alt="Heidi Williams-Foy"
              className="relative w-full aspect-[4/5] object-cover rounded-[1.5rem] grayscale contrast-110"
              data-testid="hero-photo"
            />
          </motion.div>
        </section>

        {/* ── STATS ────────────────────────────────────────────────── */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden -mt-12 md:-mt-20">
          {stats.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.08} className="bg-background/90 p-6 md:p-8 flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-black text-primary">{s.value}</span>
              <span className="text-sm text-muted-foreground leading-snug">{s.label}</span>
            </Reveal>
          ))}
        </section>

        {/* ── JOBSOXO ──────────────────────────────────────────────── */}
        <section id="jobsoxo" className="scroll-mt-12 flex flex-col gap-10" data-testid="jobsoxo-section">
          <SectionTitle eyebrow="Now building · JobsOxo">
            Getting small<br />contractors paid
          </SectionTitle>

          <div className="relative rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 via-background to-primary/10 p-8 md:p-12 overflow-hidden">
            <Hammer className="absolute -right-6 -bottom-6 w-48 h-48 text-accent/5" aria-hidden="true" />
            <div className="relative grid md:grid-cols-2 gap-x-12 gap-y-10">
              <Reveal>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">The problem</h3>
                <p className="text-lg leading-relaxed">
                  Small construction businesses run on paper invoices, spreadsheets and chasing late payments. The
                  owners are on job sites, not at a desk.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">What it is</h3>
                <p className="text-lg leading-relaxed">
                  Invoicing, payroll and accounts receivable in one place, built for small crews. It's AI-native, so
                  the paperwork mostly does itself.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">Where it stands</h3>
                <p className="text-lg leading-relaxed">
                  In development since June 2026. The first user is a working plastering business, starting with
                  invoices and materials tracking.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">Why me</h3>
                <p className="text-lg leading-relaxed">
                  I've spent a decade getting payment, data and API integrations to work at enterprise scale. JobsOxo
                  brings that to the businesses big software ignores. I co-founded it with a working contractor who
                  lives this problem every day.
                </p>
              </Reveal>
            </div>

            <Reveal className="relative mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-2xl md:text-3xl font-bold">
                We're raising a friends-and-family round to get to launch.
              </p>
              <a
                href="#contact"
                className="shrink-0 flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3 font-bold uppercase tracking-wider text-sm rounded-full hover:brightness-110 transition"
              >
                Talk to me about JobsOxo <ArrowRight className="w-4 h-4" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ── WHAT I DO ────────────────────────────────────────────── */}
        <section id="work" className="scroll-mt-12 flex flex-col gap-10" data-testid="work-section">
          <SectionTitle eyebrow="What I do">
            Technology that<br />works for people
          </SectionTitle>

          <Reveal>
            <p className="text-xl md:text-2xl font-light leading-relaxed max-w-3xl text-muted-foreground">
              I work where technology meets the institutions people rely on. I want to make established businesses
              more efficient and more secure, so the people they serve get more accurate, fairer results.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:border-primary/50 transition-colors">
                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── THINGS I'VE BUILT ────────────────────────────────────── */}
        <section id="built" className="scroll-mt-12 flex flex-col gap-10" data-testid="built-section">
          <SectionTitle eyebrow="Things I've built">
            Ideas, shipped
          </SectionTitle>

          <Reveal>
            <p className="text-xl font-light leading-relaxed max-w-3xl text-muted-foreground">
              Most of my projects start as an idea I can't stop thinking about. Here's what happened when I built them.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => {
              const inner = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold">{p.name}</h3>
                    {p.href ? (
                      <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-accent transition-colors" />
                    ) : (
                      <Sparkles className="w-5 h-5 shrink-0 text-accent/60" />
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{p.body}</p>
                  <p className="font-mono text-xs uppercase tracking-widest text-primary/80 mt-auto">{p.stack}</p>
                </>
              );
              const cls =
                "group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 flex flex-col gap-4 hover:border-accent/50 transition-colors";
              return (
                <Reveal key={p.name} delay={(i % 2) * 0.08}>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ── OFF THE CLOCK ────────────────────────────────────────── */}
        <section id="off-the-clock" className="scroll-mt-12 flex flex-col gap-10" data-testid="off-the-clock-section">
          <SectionTitle eyebrow="Off the clock">
            After hours
          </SectionTitle>

          <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-start">
            <Reveal className="flex flex-col gap-6 text-lg leading-relaxed">
              <p>
                I'm happiest figuring out something I don't understand yet, whether that's a new API, a business
                model or a language. I speak conversational Mandarin, which I studied for a year at Beijing University.
              </p>
              <p>
                I love music and New York nightlife. Dance floors are where I recharge, and this is what I'd put on forever.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-widest">
                {["Dance music", "Nightlife", "Cooking", "Design", "Family"].map((t, i) => (
                  <span
                    key={t}
                    className={`px-3 py-1.5 rounded-full border ${i % 2 ? "border-accent/40 text-accent" : "border-primary/40 text-primary"}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/30 to-primary/30 blur-2xl opacity-50" aria-hidden="true" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black">
                <div className="flex items-center gap-2 px-4 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground border-b border-white/10">
                  <Music2 className="w-4 h-4 text-accent" /> Now playing
                </div>
                <iframe
                  title="Heidi's favorite music on SoundCloud"
                  width="100%"
                  height="360"
                  allow="autoplay"
                  loading="lazy"
                  src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(SOUNDCLOUD_URL)}&color=%23f5a623&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=true`}
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── CONTACT ──────────────────────────────────────────────── */}
        <section id="contact" className="scroll-mt-12 flex flex-col gap-10" data-testid="contact-section">
          <SectionTitle eyebrow="Contact">
            Let's talk
          </SectionTitle>
          <Reveal className="grid md:grid-cols-[1fr_1.6fr] gap-10">
            <div className="flex flex-col gap-4 text-lg text-muted-foreground leading-relaxed">
              <p>Whether you're hiring, investing or just curious, I'd like to hear from you.</p>
              <a href="https://www.linkedin.com/in/heidiwilliamsfoy/" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors w-max">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href="https://github.com/HeidiW" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors w-max">
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
            <ContactForm />
          </Reveal>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────────── */}
        <footer className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground" data-testid="footer-section">
          <span>© {new Date().getFullYear()} Heidi Williams-Foy · Brooklyn</span>
          <a href="#contact" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail className="w-3.5 h-3.5" /> Say hello
          </a>
        </footer>
      </main>
    </div>
  );
}
