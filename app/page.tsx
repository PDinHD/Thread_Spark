"use client";

import * as React from "react";

function ThreadSparkLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Core orb */}
      <circle cx="12" cy="12" r="6.25" className="fill-indigo-400" opacity="0.95" />

      {/* Spark rays */}
      <path
        d="M12 2.5v3"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M12 18.5v3"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M2.5 12h3"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M18.5 12h3"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M4.65 4.65l2.15 2.15"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M17.2 17.2l2.15 2.15"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M19.35 4.65 17.2 6.8"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M6.8 17.2 4.65 19.35"
        className="stroke-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Inner highlight */}
      <path
        d="M9.2 12c.6-1.9 2.1-3.2 3.9-3.5"
        className="stroke-white"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Bobbin-like timing: hero → cards → shell (soft ease, tight stagger)
const easeBobbin: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeBobbin } },
};

const heroStagger = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.02 } } };
const cardsStagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } } };
const shellStagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } } };

type WaitlistStatus = "idle" | "loading" | "success" | "error";

export default function Page() {
  const { scrollY } = useScroll();
  const topbarOpacity = useTransform(scrollY, [0, 120], [0, 1]);

  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<WaitlistStatus>("idle");
  const [message, setMessage] = React.useState<string>("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setMessage("Please enter your email.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "landing" }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not join waitlist.");
      }

      setStatus("success");
      setMessage("You're on the list 🎉");
      setEmail("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message || "Something went wrong.");
    }
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden selection:bg-indigo-500/40">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fuchsia-600/30 via-indigo-600/30 to-cyan-500/30 animate-gradient" />

      {/* Sticky Top Bar (ghost fade-in) */}
      <motion.header
        style={{ opacity: topbarOpacity }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-black/55 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-semibold text-white/90"><ThreadSparkLogo className="h-5 w-5" />ThreadSpark</span>
          <Button
            variant="ghost"
            className="rounded-2xl text-white/80 hover:text-white hover:bg-white/10"
            onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
          >
            Join waitlist
          </Button>
        </div>
      </motion.header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-20 pb-16 text-center">
        <motion.div variants={heroStagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="flex items-center justify-center">
            <div className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-2">
              <ThreadSparkLogo className="h-9 w-9" />
              <div className="text-left">
                <div className="text-sm font-semibold text-white">ThreadSpark</div>
                <div className="text-xs text-white/60">Threads growth — gamified</div>
              </div>
            </div>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-5 text-sm text-white/65">
            Built for Threads creators · reply velocity · streaks · engagement helpers
          </motion.p>

          <motion.h1 variants={fadeUp} className="mt-6 text-5xl md:text-7xl font-bold tracking-tight">
            Grow faster on <span className="text-indigo-300">Threads</span> with <span className="text-white">ThreadSpark</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-white/70 max-w-2xl mx-auto">
            Gamified growth, reply analytics, and engagement helpers built for Threads creators.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex justify-center gap-4 flex-wrap">
            <Button
              className="px-8 py-6 text-lg rounded-2xl transition-transform hover:scale-[1.04]"
              onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get early access
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-white/15 bg-white/5 text-white/85 hover:text-white hover:bg-white/10"
              onClick={() => document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" })}
            >
              See how it works
            </Button>
          </motion.div>

          {/* Social proof (Threads-specific metrics) */}
          <motion.div variants={fadeUp} className="mt-12">
            <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70">
              <span className="text-white/85 font-medium">Early creators:</span>
              <span>+32% reply rate (14d)</span>
              <span className="opacity-60">•</span>
              <span>+18% profile taps</span>
              <span className="opacity-60">•</span>
              <span>Top 12% engagement rank</span>
            </div>
            <p className="mt-3 text-xs text-white/45">Metrics shown are from early beta cohorts & internal testing.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURE CARDS (re-animate every time) */}
      <section id="preview" className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          variants={cardsStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-120px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {["XP & Streaks", "Reply Velocity", "Engagement AI"].map((t) => (
            <motion.div key={t} variants={fadeUp}>
              <Card className="bg-white/5 border-white/10 rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2 text-white">{t}</h3>
                  <p className="text-sm text-white/60">Actionable metrics that Threads actually rewards.</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* APP SHELL PREVIEW (re-animate every time) */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          variants={shellStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-120px" }}
          className="grid md:grid-cols-[260px_1fr] gap-6"
        >
          <motion.aside variants={fadeUp} className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4">
            <div className="text-sm font-semibold text-white/85">Dashboard</div>
            <nav className="space-y-2 text-sm text-white/60">
              <div className="text-white/80">Overview</div>
              <div>XP & Levels</div>
              <div>Post Analytics</div>
              <div>Engagement AI</div>
              <div>Challenges</div>
            </nav>
          </motion.aside>

          <motion.main variants={fadeUp} className="rounded-2xl bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-semibold mb-4 text-white">Creator Overview</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-black/35 border border-white/10 p-4">
                <div className="text-xs text-white/50">Reply Velocity</div>
                <div className="text-2xl font-bold text-white">+41%</div>
                <div className="mt-1 text-xs text-white/45">Replies/post trending up</div>
              </div>
              <div className="rounded-xl bg-black/35 border border-white/10 p-4">
                <div className="text-xs text-white/50">7-Day XP</div>
                <div className="text-2xl font-bold text-white">1,280</div>
                <div className="mt-1 text-xs text-white/45">Streak bonus included</div>
              </div>
              <div className="rounded-xl bg-black/35 border border-white/10 p-4">
                <div className="text-xs text-white/50">Engagement Rank</div>
                <div className="text-2xl font-bold text-white">Top 12%</div>
                <div className="mt-1 text-xs text-white/45">Within your niche</div>
              </div>
            </div>
          </motion.main>
        </motion.div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className="border-t border-white/10 bg-black/60">
        <div className="max-w-xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl font-bold text-white">Join the ThreadSpark waitlist</h2>
          <p className="mt-4 text-white/60">Founder perks, beta access, and priority onboarding.</p>

          <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@creator.com"
              className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
            <Button type="submit" disabled={status === "loading"} className="rounded-2xl">
              {status === "loading" ? "Adding…" : "Get early access"}
            </Button>
          </form>

          <div className="mt-3 min-h-[20px]">
            {status === "success" && <p className="text-sm text-emerald-300/90">{message}</p>}
            {status === "error" && <p className="text-sm text-red-300/90">{message}</p>}
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 text-center text-xs text-white/40 border-t border-white/10">
        © {new Date().getFullYear()} ThreadSpark
      </footer>
    </div>
  );
}
