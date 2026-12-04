import { motion } from "framer-motion";
import { CloudRain, Github, Linkedin, Send, CheckCircle, AlertCircle, ArrowRight, ArrowUpRight, Hammer } from "lucide-react";
import profilePhoto from "@assets/profile-photo-C9nmBW5u_1782931675382.jpg";
import { useEffect, useMemo, useRef, useState } from "react";

/* ── Content ─────────────────────────────────────────────────────── */

const SOUNDCLOUD_URL = "https://soundcloud.com/dariusofficial";

const clients = [
  "Samsung", "Disney+", "Amazon", "Men's Wearhouse", "Mattel", "Reformation",
  "SKIMS", "Gymshark", "Alo", "Prenuvo", "True Classic", "Allbirds",
];

const stats = [
  { value: "10+", label: "years at TikTok, Reddit and JW Player" },
  { value: "10x", label: "weekly ad investment growth for Prenuvo" },
  { value: "100+", label: "client workshops led" },
  { value: "300+", label: "people trained in a single session" },
];

const capabilities = [
  {
    title: "Integrations",
    body: "Server-side events, APIs and data pipelines that hold up in production, for brands like Men's Wearhouse and Reformation.",
  },
  {
    title: "Launches",
    body: "Samsung Galaxy S22, the Disney+ Andor premiere, Amazon Black Friday. Every one beat its goals.",
  },
  {
    title: "Teaching",
    body: "Making the hard parts make sense, from client workshops to the docs teammates actually use.",
  },
];

const projects = [
  {
    name: "Creative Suitability Scorer",
    body: "Scores ad creative before it runs.",
    stack: "Claude Vision · Next.js",
    href: "https://github.com/HeidiW/creative-suitability-scorer",
  },
  {
    name: "Attribution Reconciliation Diagnostic",
    body: "Explains why the ad platform's numbers and yours disagree.",
    stack: "Claude API · Next.js",
  },
  {
    name: "Podcast → Plan",
    body: "Turns a podcast episode into an action plan in Notion.",
    stack: "Next.js · Notion API",
  },
  {
    name: "Multi-agent research workflow",
    body: "Orchestrator, guardrails, parallel agents and a synthesis step that tracks what changed.",
    stack: "n8n · Agentic AI",
  },
];

const ideas = [
  { q: "What if a contractor got paid the day the job was done?", status: "Exploring" },
  { q: "Can an AI agent install a tracking pixel better than a person can?", status: "Testing" },
  { q: "Why do the ad platform and the brand never agree on the numbers?", status: "Building" },
  { q: "Why does every startup rebuild customer support from scratch?", status: "Sketching" },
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
          placeholder="Hiring, JobsOxo, or just saying hello?"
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

/* ── Rain ────────────────────────────────────────────────────────── */

function Rain({ count = 90 }: { count?: number }) {
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * -12,
        duration: 0.9 + Math.random() * 1.4,
        height: 40 + Math.random() * 70,
        opacity: 0.08 + Math.random() * 0.22,
        key: i,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden rain" aria-hidden="true">
      {drops.map((d) => (
        <span
          key={d.key}
          className="raindrop"
          style={{
            left: `${d.left}%`,
            height: `${d.height}px`,
            opacity: d.opacity,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* Soft rain sound made in the browser: filtered noise, no audio files. */
function useRainSound() {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => () => { ctxRef.current?.close(); }, []);

  function toggle() {
    if (!ctxRef.current) {
      const ctx = new AudioContext();
      const len = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const data = buf.getChannelData(c);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.04 * white) / 1.04; // brown-ish noise
          data[i] = last * 3 + white * 0.08; // plus a little patter
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2400;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(lp).connect(gain).connect(ctx.destination);
      src.start();
      ctxRef.current = ctx;
      gainRef.current = gain;
    }
    const ctx = ctxRef.current!;
    const g = gainRef.current!.gain;
    ctx.resume();
    g.cancelScheduledValues(ctx.currentTime);
    g.setTargetAtTime(on ? 0 : 0.35, ctx.currentTime, 0.6);
    setOn(!on);
  }

  return { on, toggle };
}

/* ── Layout helpers ──────────────────────────────────────────────── */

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

function Track({ n, title, id, children }: { n: string; title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 grid md:grid-cols-[9rem_1fr] gap-6 md:gap-10" data-testid={`${id}-section`}>
      <Reveal className="md:sticky md:top-10 self-start flex md:flex-col items-baseline md:items-start gap-3">
        <span className="font-serif italic text-5xl md:text-6xl text-primary/40 leading-none">{n}</span>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{title}</span>
      </Reveal>
      <div className="flex flex-col gap-10 min-w-0">{children}</div>
    </section>
  );
}

const pill =
  "flex items-center gap-2 px-6 py-3 font-bold uppercase tracking-wider text-sm rounded-full transition";

/* ── Page ────────────────────────────────────────────────────────── */

export default function Home() {
  const rain = useRainSound();
  return (
    <div className="min-h-screen w-full relative selection:bg-accent selection:text-accent-foreground">
      {/* Stage lights */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 -left-40 w-[44rem] h-[44rem] rounded-full bg-primary/15 blur-[150px] drift" />
        <div className="absolute top-1/3 -right-56 w-[40rem] h-[40rem] rounded-full bg-accent/15 blur-[150px] drift-slow" />
      </div>
      <Rain />
      {/* Film grain */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.05] mix-blend-overlay grain" aria-hidden="true" />

      {/* Tracklist nav */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
        <a href="#top" className="font-bold">HWF</a>
        <nav className="flex gap-5 md:gap-7 text-muted-foreground">
          {[
            ["01", "JobsOxo", "jobsoxo"],
            ["02", "Work", "work"],
            ["03", "Built", "built"],
            ["04", "Lab", "lab"],
            ["05", "Say hi", "contact"],
          ].map(([n, label, id], i) => (
            <a key={id} href={`#${id}`} className={`hover:text-accent transition-colors ${i > 0 && i < 4 ? "hidden sm:inline" : ""}`}>
              <span className="text-primary/50 mr-1.5">{n}</span>{label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col gap-32 md:gap-44 pb-28">

        {/* ── HERO: the flyer ──────────────────────────────────────── */}
        <section className="pt-14 md:pt-20 grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center" data-testid="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Brooklyn, NY <span className="text-accent mx-2">☾</span> after dark
            </p>

            <h1 className="text-[clamp(2.6rem,10.5vw,7.5rem)] md:text-[clamp(3rem,7.6vw,7.5rem)] font-serif font-medium tracking-tight leading-[0.9]" data-testid="hero-name">
              Heidi<br />
              <span className="whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-accent via-[hsl(15_70%_75%)] to-primary">Williams&#8209;Foy</span>
            </h1>

            <p className="font-mono text-sm md:text-base uppercase tracking-[0.25em] flex flex-wrap gap-x-4 gap-y-1">
              <span>Solutions</span><span className="text-accent">✧</span>
              <span>Strategy</span><span className="text-accent">✧</span>
              <span>Agentic AI</span>
            </p>

            <p className="font-serif text-3xl md:text-5xl font-normal italic leading-[1.1] tracking-tight max-w-2xl" data-testid="hero-tagline">
              Better systems.<br />
              <span className="text-muted-foreground">Fairer outcomes.</span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#jobsoxo" className={`${pill} bg-accent text-accent-foreground hover:brightness-110`}>
                Now building: JobsOxo <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://github.com/HeidiW" target="_blank" rel="noreferrer" aria-label="GitHub"
                className="p-3 rounded-full border border-white/15 hover:border-primary hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/heidiwilliamsfoy/" target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="p-3 rounded-full border border-white/15 hover:border-primary hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-60 md:w-80 mx-auto md:mx-0"
            data-testid="hero-photo-container"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/60 via-transparent to-accent/60 blur-xl opacity-70" />
            <img
              src={profilePhoto}
              alt="Heidi Williams-Foy"
              className="relative w-full aspect-[4/5] object-cover rounded-[1.5rem] grayscale-[60%] sepia-[25%] brightness-90 contrast-95"
              data-testid="hero-photo"
            />
          </motion.div>
        </section>

        {/* ── CLIENT STRIP ─────────────────────────────────────────── */}
        <section className="-mt-16 md:-mt-28 border-y border-white/10 py-5 overflow-hidden marquee-container" aria-label="Brands I've worked with">
          <div className="marquee-track font-serif italic text-2xl md:text-3xl text-foreground/35">
            {[0, 1].map((k) => (
              <span key={k} className="inline-flex items-center" aria-hidden={k === 1}>
                {clients.map((c) => (
                  <span key={c} className="inline-flex items-center">
                    <span className="hover:text-foreground transition-colors">{c}</span>
                    <span className="text-accent/60 text-lg mx-6">✧</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </section>

        {/* ── 01 JOBSOXO ───────────────────────────────────────────── */}
        <Track n="01" title="Now building" id="jobsoxo">
          <Reveal>
            <h2 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-[0.95]">
              JobsOxo
            </h2>
            <p className="mt-5 font-serif text-2xl md:text-3xl font-normal leading-snug max-w-2xl">
              Small contractors do the work, then wait weeks to get paid. JobsOxo fixes the part after the job.
            </p>
          </Reveal>

          <Reveal className="relative rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 via-background to-primary/10 p-8 md:p-10 overflow-hidden">
            <Hammer className="absolute -right-6 -bottom-6 w-44 h-44 text-accent/5" aria-hidden="true" />
            <div className="relative grid sm:grid-cols-3 gap-8">
              {[
                ["Invoicing", "Out the door from the job site."],
                ["Payroll", "Crews paid on time, without the spreadsheet."],
                ["Receivables", "Fewer late payments, less chasing."],
              ].map(([t, b]) => (
                <div key={t}>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">{t}</h3>
                  <p className="text-lg leading-snug">{b}</p>
                </div>
              ))}
            </div>
            <p className="relative mt-10 text-muted-foreground leading-relaxed max-w-2xl">
              AI-native, and built with a working plastering business as its first user.
            </p>
            <div className="relative mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <p className="text-xl font-bold">Want to follow along or get involved?</p>
              <a href="#contact" className={`${pill} shrink-0 bg-accent text-accent-foreground hover:brightness-110 w-max`}>
                Let's talk <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </Track>

        {/* ── 02 WORK ──────────────────────────────────────────────── */}
        <Track n="02" title="The work" id="work">
          <Reveal>
            <p className="font-serif text-3xl md:text-5xl font-normal leading-[1.15] tracking-tight max-w-3xl">
              Ten years making the tech behind big brands{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[hsl(15_70%_75%)] to-primary">actually work.</span>
            </p>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {stats.map((s, i) => (
              <Reveal key={s.value + s.label} delay={i * 0.06} className="bg-background p-6 flex flex-col gap-2">
                <span className="font-serif text-4xl md:text-5xl font-medium text-accent">{s.value}</span>
                <span className="text-sm text-muted-foreground leading-snug">{s.label}</span>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="py-6 grid md:grid-cols-[16rem_1fr] gap-2 md:gap-8">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </Track>

        {/* ── 03 BUILT ─────────────────────────────────────────────── */}
        <Track n="03" title="Built" id="built">
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => {
              const inner = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium leading-tight">{p.name}</h3>
                    {p.href && <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-accent transition-colors" />}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{p.body}</p>
                  <p className="font-mono text-xs uppercase tracking-widest text-primary/80 mt-auto pt-2">{p.stack}</p>
                </>
              );
              const cls =
                "group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 flex flex-col gap-3 hover:border-accent/50 hover:-translate-y-1 transition-all";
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
        </Track>

        {/* ── 04 LAB ───────────────────────────────────────────────── */}
        <Track n="04" title="In the lab" id="lab">
          <Reveal>
            <p className="font-serif text-2xl md:text-3xl font-normal leading-snug max-w-2xl">
              Questions I can't stop poking at.
            </p>
          </Reveal>
          <ol className="flex flex-col">
            {ideas.map((idea, i) => (
              <Reveal key={idea.q} delay={i * 0.05}>
                <li className="group grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 border-b border-white/10">
                  <span className="font-mono text-sm text-primary/50">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-serif text-xl md:text-2xl font-normal leading-snug group-hover:text-accent transition-colors">{idea.q}</p>
                  <span className="col-start-2 md:col-start-3 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground border border-white/15 rounded-full px-3 py-1 w-max">
                    {idea.status}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </Track>

        {/* ── 05 CONTACT ───────────────────────────────────────────── */}
        <Track n="05" title="Say hi" id="contact">
          <Reveal>
            <h2 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-[0.95]">
              Let's make<br />something.
            </h2>
          </Reveal>
          <Reveal className="grid lg:grid-cols-[1fr_1.7fr] gap-10">
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>Fluent in APIs. Conversational in Mandarin.</p>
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
        </Track>

        <footer className="border-t border-white/10 pt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground" data-testid="footer-section">
          © {new Date().getFullYear()} Heidi Williams-Foy <span className="text-accent mx-2">✧</span> Brooklyn
        </footer>
      </main>

      {/* Now playing + rain sound */}
      <div className="fixed bottom-4 right-4 z-20 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest">
        <button
          type="button"
          onClick={rain.toggle}
          aria-pressed={rain.on}
          className={`flex items-center gap-2 rounded-full border px-4 py-2 backdrop-blur transition-colors ${rain.on ? "border-primary/60 bg-primary/15 text-foreground" : "border-white/15 bg-background/70 text-muted-foreground hover:text-foreground"}`}
          data-testid="rain-toggle"
        >
          <CloudRain className="w-3.5 h-3.5" /> Rain {rain.on ? "on" : "off"}
        </button>
        <a
          href={SOUNDCLOUD_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-full border border-white/15 bg-background/70 backdrop-blur px-4 py-2 text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors"
          data-testid="now-playing"
        >
          <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
            <span className="eq w-[3px] bg-accent" />
            <span className="eq eq-2 w-[3px] bg-primary" />
            <span className="eq eq-3 w-[3px] bg-accent" />
          </span>
          Darius
        </a>
      </div>
    </div>
  );
}
