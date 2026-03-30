"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShinyText } from "@/components/ui/ShinyText";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter.tsx";
import { Variants } from "framer-motion";


// ─── Types ────────────────────────────────────────────────────────────────────
interface HeroProps {
  visitorCount?: number;
  siteName?: string;
  isDark?: boolean;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function GridLines({ isDark }: { isDark: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={isDark ? "rgba(220,38,38,0.06)" : "rgba(220,38,38,0.05)"}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
    </div>
  );
}

function Orb({
  className,
  delay = 0,
  duration = 7,
}: {
  className: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{
        y: [0, -28, 0],
        scale: [1, 1.07, 1],
        opacity: [0.45, 0.7, 0.45],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function RingDecor({ isDark }: { isDark: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ring-pulse"
        style={{
          width: 500,
          height: 500,
          border: `1px solid ${isDark ? "rgba(220,38,38,0.13)" : "rgba(220,38,38,0.10)"}`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ring-pulse"
        style={{
          width: 760,
          height: 760,
          border: `1px solid ${isDark ? "rgba(220,38,38,0.07)" : "rgba(220,38,38,0.05)"}`,
          animationDelay: "1s",
        }}
      />
    </>
  );
}

function FeaturePill({
  icon,
  label,
  delay,
  isDark,
}: {
  icon: string;
  label: string;
  delay: number;
  isDark: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -2, scale: 1.02 }}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
        border backdrop-blur-sm cursor-default select-none transition-all duration-300
        ${
          isDark
            ? "bg-red-950/30 border-red-800/30 text-red-300 hover:bg-red-900/40 hover:border-red-700/50"
            : "bg-red-50/90 border-red-200/70 text-red-700 hover:bg-red-100 hover:border-red-300/80"
        }
      `}
    >
      <span className="text-base leading-none">{icon}</span>
      <span className="font-['DM_Sans']">{label}</span>
    </motion.div>
  );
}

function StatCard({
  value,
  suffix = "",
  label,
  delay,
  isDark,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay: number;
  isDark: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className={`
        flex flex-col items-center px-6 py-4 rounded-2xl border
        backdrop-blur-sm transition-all duration-300 group min-w-[108px]
        ${
          isDark
            ? "bg-black/30 border-red-900/25 hover:border-red-700/40 hover:bg-black/40"
            : "bg-white/70 border-red-100 hover:border-red-200 hover:bg-white/90 shadow-sm"
        }
      `}
    >
      <span
        className={`text-2xl font-bold tabular-nums font-['Syne'] ${
          isDark ? "text-red-400" : "text-red-600"
        }`}
      >
        <AnimatedCounter value={value} duration={2000} suffix={suffix} />
      </span>
      <span
        className={`text-xs mt-1 font-medium font-['DM_Sans'] ${
          isDark ? "text-white/35" : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </motion.div>
  );
}

// ─── Animation variants ───────────────────────────────────────────────────────
// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   show: (delay: number = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
//   }),
// };
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom,
      duration: 0.6,
    },
  }),
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function HeroSection({
  visitorCount = 7128,
  siteName = "College Predictor",
  isDark = false,
}: HeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    { icon: "🎯", label: "College Predictor", delay: 0.7 },
    { icon: "📊", label: "Cutoff Analysis",   delay: 0.8 },
    { icon: "⚙️", label: "Preference Optimizer", delay: 0.9 },
  ];

  const stats = [
    { value: visitorCount, suffix: "+", label: "Predictions Made", delay: 1.0 },
    { value: 500,          suffix: "+", label: "Colleges Listed",  delay: 1.1 },
    { value: 98,           suffix: "%", label: "Accuracy Rate",    delay: 1.2 },
  ];

  return (
    <>
      {/* ── Google Fonts ── */}
      {/* Add this to your _document.tsx / layout.tsx instead for production */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');

        /* Ring pulse */
        @keyframes ring-pulse {
          0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
          50%       { opacity: 1;    transform: translate(-50%, -50%) scale(1.04); }
        }
        .animate-ring-pulse {
          animation: ring-pulse 3s ease-in-out infinite;
        }

        /* Gradient title sweep */
        @keyframes gradient-shift {
          0%   { background-position: 0%   50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0%   50%; }
        }
        .hero-gradient-title {
          background: linear-gradient(135deg, #dc2626 0%, #f87171 45%, #ef4444 70%, #dc2626 100%);
          background-size: 220% 220%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: gradient-shift 4.5s ease infinite;
        }

        /* Shimmer badge border */
        @keyframes badge-border {
          0%   { background-position: 0%   50%; }
          100% { background-position: 200% 50%; }
        }
        .badge-shimmer-border {
          position: relative;
          isolation: isolate;
        }
        .badge-shimmer-border::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 9999px;
          background: linear-gradient(90deg, transparent, rgba(220,38,38,0.5), transparent);
          background-size: 200% 100%;
          animation: badge-border 2.5s linear infinite;
          z-index: -1;
        }

        /* Primary CTA shimmer sweep */
        .cta-shimmer {
          position: relative;
          overflow: hidden;
        }
        .cta-shimmer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.14);
          transform: translateX(-110%);
          transition: transform 0.38s ease;
        }
        .cta-shimmer:hover::after { transform: translateX(110%); }

        /* Scroll indicator */
        @keyframes scroll-bounce {
          0%, 100% { transform: translateY(0);    opacity: 1;   }
          50%       { transform: translateY(8px);  opacity: 0.3; }
        }
        .scroll-dot-anim {
          animation: scroll-bounce 1.7s ease-in-out infinite;
        }
      `}</style>

      <section
        className={`
          relative min-h-screen flex flex-col overflow-hidden
          ${isDark ? "bg-[#030303]" : "bg-gray-50"}
        `}
        aria-label="Hero section"
      >
        {/* ── Background ── */}
        <GridLines isDark={isDark} />
        <RingDecor isDark={isDark} />

        <Orb
          className={`w-[560px] h-[560px] ${isDark ? "bg-red-600/10" : "bg-red-400/8"} -top-36 -right-28`}
          delay={0} duration={7}
        />
        <Orb
          className={`w-[380px] h-[380px] ${isDark ? "bg-red-700/8" : "bg-red-300/10"} top-1/2 -left-40`}
          delay={2} duration={9}
        />
        <Orb
          className={`w-[280px] h-[280px] ${isDark ? "bg-red-800/10" : "bg-red-200/15"} bottom-10 right-1/4`}
          delay={4} duration={8}
        />

        {/* ── Main content ── */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-center mx-auto -mt-10">

          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1,  y: 0    }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-10"
          >
            <div
              className={`
                badge-shimmer-border
                inline-flex items-center gap-3 px-5 py-2.5 rounded-full
                font-['DM_Sans'] text-sm font-medium
                ${
                  isDark
                    ? "bg-red-950/40 border border-red-900/40 text-red-300"
                    : "bg-white border border-red-200 text-red-700 shadow-sm"
                }
              `}
            >
              {/* Pulse dot */}
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>

              {/* ShinyText wrapping the count */}
              <ShinyText shimmerWidth={100} speed={3.5}>
                <span className="font-bold tabular-nums">
                  {visitorCount.toLocaleString()}+
                </span>
              </ShinyText>

              <span >students predicted their college</span>
            </div>
          </motion.div>

          {/* Headline block */}
          <motion.div
            initial="hidden"
            animate="show"
            className="mb-7"
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              custom={0.1}
              className={`
                font-['DM_Sans'] text-xs sm:text-sm font-medium
                tracking-[0.2em] uppercase mb-4
                ${isDark ? "text-red-500/65" : "text-red-500/75"}
              `}
            >
              Your Smart Admission Companion
            </motion.p>
                  <motion.h1
  variants={fadeUp}
  custom={0.18}
  className="font-['Syne'] font-extrabold leading-[1.02] tracking-tight"
>
  <span
    className="hero-gradient-title block text-[clamp(52px,10vw,88px)] brightness-125"
    style={{ textShadow: "0 0 20px rgba(255,0,0,0.25)" }}
  >
    {siteName}
  </span>

              {/* Sub-headline */}
              <motion.span
                variants={fadeUp}
                custom={0.3}
                className={`
                  block text-[clamp(20px,4vw,34px)] font-semibold font-['DM_Sans'] mt-4
                  ${isDark ? "text-white/78" : "text-gray-700"}
                `}
              >
                Predict.{" "}
                <span className={isDark ? "text-red-400" : "text-red-600"}>
                  Analyze.
                </span>{" "}
                Decide.
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.7, ease: "easeOut" }}
            className={`
              max-w-2xl text-[clamp(15px,2vw,18px)] leading-[1.8] font-['DM_Sans'] mb-10
              ${isDark ? "text-white/48" : "text-gray-500"}
            `}
          >
            Stop guessing. Our AI-powered platform predicts your dream college,
            dissects cutoff trends, and optimizes your preference list — so you
            walk into counselling with{" "}
            <span className={`font-medium ${isDark ? "text-white/70" : "text-gray-700"}`}>
              total confidence.
            </span>
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {features.map((f) => (
              <FeaturePill key={f.label} {...f} isDark={isDark} />
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1,  y: 0  }}
            transition={{ delay: 0.48, duration: 0.65, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            {/* Primary */}
            <motion.div whileTap={{ scale: 0.96 }} whileHover={{ y: -2 }}>
              <Link
                href="/predict"
                className={`
                  cta-shimmer
                  inline-flex items-center gap-2.5
                  px-8 py-4 rounded-2xl
                  font-['Syne'] font-bold text-[15px] text-white
                  bg-gradient-to-br from-red-600 via-red-500 to-red-600
                  shadow-lg shadow-red-600/25 hover:shadow-red-600/40
                  transition-shadow duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2
                `}
              >
                <span>Predict My College</span>
                <svg
                  width="17" height="17" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Secondary */}
            <motion.div whileTap={{ scale: 0.96 }} whileHover={{ y: -2 }}>
              <Link
                href="/about"
                className={`
                  inline-flex items-center gap-2.5
                  px-8 py-4 rounded-2xl
                  font-['Syne'] font-bold text-[15px]
                  border-2 backdrop-blur-sm
                  transition-all duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2
                  ${
                    isDark
                      ? "border-red-800/50 text-white/80 hover:border-red-600/65 hover:bg-red-950/30"
                      : "border-red-200 text-gray-700 hover:border-red-400 hover:bg-red-50/60"
                  }
                `}
              >
                <svg
                  width="17" height="17" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
                <span>Learn More</span>
              </Link>
            </motion.div>

            {/* Tertiary anchor */}
            <motion.a
              href="#features"
              whileTap={{ scale: 0.96 }}
              className={`
                inline-flex items-center gap-1.5
                px-5 py-4 rounded-2xl
                font-['DM_Sans'] font-medium text-sm
                transition-colors duration-200
                ${isDark ? "text-white/35 hover:text-white/65" : "text-gray-400 hover:text-gray-600"}
              `}
            >
              <span>Explore features</span>
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-3">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} isDark={isDark} />
            ))}
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.9 }}
          className="relative z-10 flex flex-col items-center pb-10 gap-2"
          aria-hidden="true"
        >
          <span
            className={`
              font-['DM_Sans'] text-[10px] tracking-[0.22em] uppercase
              ${isDark ? "text-white/22" : "text-gray-400/70"}
            `}
          >
            Scroll
          </span>
          <div
            className={`
              w-5 h-8 rounded-full border flex items-start justify-center pt-1.5
              ${isDark ? "border-white/12" : "border-gray-300/70"}
            `}
          >
            <div
              className={`
                scroll-dot-anim w-1.5 h-1.5 rounded-full
                ${isDark ? "bg-red-500/65" : "bg-red-400/80"}
              `}
            />
          </div>
        </motion.div>

        {/* ── Bottom fade ── */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-36 pointer-events-none"
          style={{
            background: isDark
              ? "linear-gradient(to top, rgba(3,3,3,0.85), transparent)"
              : "linear-gradient(to top, rgba(249,250,251,0.95), transparent)",
          }}
        />
      </section>
    </>
  );
}