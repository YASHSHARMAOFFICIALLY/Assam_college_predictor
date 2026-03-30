"use client"
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { sitename, upiID } from "../../constants";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  FiArrowRight,
  FiBarChart2,
  FiBookOpen,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiCopy,
  FiLayers,
  FiTarget,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

void motion;

const trustItems = [
  "Rank-aware predictions",
  "Round-wise cutoff trends",
  "Smarter preference planning",
  "PYQ practice workflows",
  "Fast mobile experience",
  "Built for serious aspirants",
];

const statItems = [
  { value: "94%", label: "prediction confidence benchmark" },
  { value: "8+", label: "years of historical cutoff context" },
  { value: "4", label: "core tools in one flow" },
];

const workflowItems = [
  {
    title: "Predict your realistic options",
    description:
      "Start with your rank or marks and get a filtered shortlist that reflects actual historical movement.",
  },
  {
    title: "Compare trends before choosing",
    description:
      "Validate branch, college, category, and round patterns before you commit to a decision.",
  },
  {
    title: "Lock a stronger preference list",
    description:
      "Simulate different orderings, remove weak choices, and move into counseling with more confidence.",
  },
];

const faqItems = [
  {
    question: "How accurate are the predictions?",
    answer:
      "Predictions are based on historical counseling data and trend matching. They are designed to improve decision quality, not replace official allotment results.",
  },
  {
    question: "Can I use this before final counseling data is released?",
    answer:
      "Yes. The landing flow is built to help you estimate outcomes, shortlist options, and prepare a better preference order before live rounds begin.",
  },
  {
    question: "What makes the preference tool useful?",
    answer:
      "It helps you test multiple orderings and understand how small changes can affect likely allotments across rounds.",
  },
  {
    question: "Is PYQ now part of the main experience?",
    answer:
      "Yes. PYQ is positioned as a supporting prep layer so students can move from college planning into targeted revision without leaving the product.",
  },
];

const Counter = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView && value > 0) {
      setDisplayValue(0);
      const controls = animate(count, value, {
        duration: 1.8,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
      return controls.stop;
    }
  }, [count, isInView, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [rounded]);

  return <span ref={ref}>{displayValue}</span>;
};

const Marquee = ({ currentTheme, isDark }) => (
  <div className="relative overflow-hidden border-y border-red-200/70 dark:border-red-900/50">
    <div
      className={`absolute inset-0 ${isDark ? "bg-gradient-to-r from-black via-red-950/20 to-black" : "bg-gradient-to-r from-red-50 via-white to-red-50"}`}
    />
    <div className="relative flex overflow-hidden py-4">
      {[0, 1].map((row) => (
        <motion.div
          key={row}
          animate={{ x: row === 0 ? ["0%", "-100%"] : ["-100%", "0%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex min-w-full shrink-0 items-center gap-4 pr-4"
        >
          {[...trustItems, ...trustItems].map((item, index) => (
            <div
              key={`${row}-${item}-${index}`}
              className={`flex items-center gap-3 rounded-full border px-4 py-2 text-sm whitespace-nowrap ${currentTheme.cardBg} ${currentTheme.border} ${currentTheme.textMuted}`}
            >
              <span className={currentTheme.primary}>•</span>
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  </div>
);

export default function Home() {
  const navigate = useNavigate();
  const { visitorCount } = useOutletContext();
  const { currentTheme, isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  const features = [
    {
      title: "College Predictor",
      description:
        "Estimate realistic colleges and branches faster, without manually comparing scattered cutoff PDFs.",
      icon: <FiTarget className={`text-xl ${currentTheme.icon}`} />,
      cta: "Open predictor",
      onClick: () => navigate("/predict"),
      accent: isDark ? "bg-red-950/60" : "bg-red-50",
    },
    {
      title: "Cutoff Explorer",
      description:
        "Study year-over-year movement by round, category, and branch before you make a risky choice.",
      icon: <FiBarChart2 className={`text-xl ${currentTheme.icon}`} />,
      cta: "Explore cutoffs",
      onClick: () => navigate("/cutoff"),
      accent: isDark ? "bg-red-950/60" : "bg-red-50",
    },
    {
      title: "Preference Simulator",
      description:
        "Test multiple list orders and see how better sequencing can improve likely allotment outcomes.",
      icon: <FiLayers className={`text-xl ${currentTheme.icon}`} />,
      cta: "Simulate preferences",
      onClick: () => navigate("/preference"),
      accent: isDark ? "bg-red-950/60" : "bg-red-50",
    },
    {
      title: "PYQ Practice",
      description:
        "Move from planning into prep with topic-driven previous year questions in the same product flow.",
      icon: <FiBookOpen className={`text-xl ${currentTheme.icon}`} />,
      cta: "Browse PYQs",
      onClick: () => navigate("/pyq"),
      accent: isDark ? "bg-red-950/60" : "bg-red-50",
    },
  ];

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${currentTheme.pageBg}`}
    >
      <section className="relative isolate overflow-hidden">
        <div
          className={`absolute inset-0 ${isDark ? "bg-[radial-gradient(circle_at_top_left,rgba(127,29,29,0.35),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(120,53,15,0.2),transparent_30%),linear-gradient(180deg,#121212_0%,#121212_100%)" : "bg-[radial-gradient(circle_at_top_left,rgba(184,14,14,0.12),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.08),transparent_28%),linear-gradient(180deg,#fff7f7_0%,#f8fafc_52%,#f8fafc_100%)]"}`}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-400/40 to-transparent" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="relative mx-auto grid max-w-7xl gap-14 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24"
        >
          <div className="max-w-3xl">
            <motion.div
              variants={item}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${currentTheme.cardBg} ${currentTheme.border} ${currentTheme.textMuted}`}
            >
              <span className={`h-2 w-2 rounded-full ${isDark ? "bg-red-400" : "bg-red-600"}`} />
              Your Smart College Admission Companion
            </motion.div>

            <motion.h1
              variants={item}
              className={`mt-6 text-4xl font-semibold tracking-tight sm:text-6xl ${currentTheme.textMain}`}
            >
              <span className={currentTheme.textMain}>Your </span>
              <span className="bg-gradient-to-r from-red-700 via-red-600 to-red-500 bg-clip-text text-transparent">
                College Predictor
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className={`mt-6 max-w-2xl text-lg leading-8 sm:text-xl ${currentTheme.textMuted}`}
            >
              Predict your dream college, analyze cutoffs, and master your
              preferences - all in one powerful platform.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                onClick={() => navigate("/predict")}
                className={`inline-flex items-center gap-2 rounded-2xl px-7 py-4 font-semibold shadow-lg ${currentTheme.btnGradient} ${currentTheme.btnText}`}
              >
                Start Free Prediction
                <FiArrowRight />
              </motion.button>

              <motion.a
                href="#features"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className={`inline-flex items-center gap-2 rounded-2xl border px-7 py-4 font-semibold ${currentTheme.cardBg} ${currentTheme.btnOutlineBorder} ${currentTheme.btnOutlineText} ${currentTheme.btnSecondaryHover}`}
              >
                Explore the Platform
                <FiArrowRight />
              </motion.a>

              <Link
                to="/about"
                className={`text-sm font-medium underline-offset-4 hover:underline ${currentTheme.textMuted}`}
              >
                Learn More
              </Link>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <div
                className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 text-sm ${currentTheme.cardBg} ${currentTheme.border}`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_0_6px_rgba(34,197,94,0.12)]" />
                <span className={currentTheme.textMuted}>
                  <span className={`font-semibold ${currentTheme.primary}`}>
                    <Counter value={visitorCount} />+
                  </span>{" "}
                  students have already used the platform
                </span>
              </div>
              <div className={`text-sm ${currentTheme.textMuted}`}>
                Faster shortlisting. Cleaner decisions. Less guesswork.
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3"
            >
              {statItems.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-3xl border p-5 backdrop-blur ${currentTheme.cardBg} ${currentTheme.border}`}
                >
                  <div className={`text-3xl font-semibold ${currentTheme.textMain}`}>
                    {stat.value}
                  </div>
                  <p className={`mt-2 text-sm leading-6 ${currentTheme.textMuted}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={item} className="relative">
            <div
              className={`relative overflow-hidden rounded-[28px] border p-4 shadow-2xl ${currentTheme.cardBg} ${currentTheme.border}`}
            >
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-red-500/10 to-transparent" />
              <div className="relative rounded-[24px] border border-red-200/60 p-6 dark:border-red-900/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.24em] ${currentTheme.textMuted}`}>
                      Decision Preview
                    </p>
                    <h2 className={`mt-2 text-2xl font-semibold ${currentTheme.textMain}`}>
                      Plan once. Compare everything.
                    </h2>
                  </div>
                  <div
                    className={`rounded-2xl px-3 py-2 text-xs font-medium ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
                  >
                    Live workflow
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div
                    className={`rounded-3xl border p-5 ${currentTheme.cardBg} ${currentTheme.border}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className={`text-sm font-medium ${currentTheme.textMuted}`}>
                          Best next action
                        </p>
                        <p className={`mt-2 text-lg font-semibold ${currentTheme.textMain}`}>
                          Start with prediction, then refine with cutoff data.
                        </p>
                      </div>
                      <div className={`rounded-2xl p-3 ${isDark ? "bg-red-950/60" : "bg-red-50"}`}>
                        <FiTarget className={currentTheme.icon} />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div
                      className={`rounded-3xl border p-5 ${currentTheme.cardBg} ${currentTheme.border}`}
                    >
                      <p className={`text-sm ${currentTheme.textMuted}`}>
                        Shortlist strength
                      </p>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-red-100 dark:bg-red-950/60">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "78%" }}
                          transition={{ duration: 1.1, delay: 0.3 }}
                          className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                        />
                      </div>
                      <p className={`mt-3 text-sm font-medium ${currentTheme.textMain}`}>
                        78% aligned with your expected range
                      </p>
                    </div>

                    <div
                      className={`rounded-3xl border p-5 ${currentTheme.cardBg} ${currentTheme.border}`}
                    >
                      <p className={`text-sm ${currentTheme.textMuted}`}>
                        Included modules
                      </p>
                      <div className="mt-3 space-y-2">
                        {["Predict", "Cutoffs", "Preference", "PYQ"].map(
                          (label) => (
                            <div
                              key={label}
                              className={`flex items-center gap-2 text-sm ${currentTheme.textMain}`}
                            >
                              <FiCheckCircle className={currentTheme.primary} />
                              <span>{label}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`rounded-3xl border p-5 ${isDark ? "bg-red-950/30" : "bg-red-50/80"} ${currentTheme.border}`}
                  >
                    <p className={`text-sm ${currentTheme.textMuted}`}>
                      Why students trust it
                    </p>
                    <p className={`mt-2 text-base leading-7 ${currentTheme.textMain}`}>
                      Built to help you compare options faster, reduce guesswork,
                      and move into counseling with more confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Marquee currentTheme={currentTheme} isDark={isDark} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className={`rounded-[32px] border p-8 sm:p-10 ${currentTheme.cardBg} ${currentTheme.border}`}
        >
          <motion.div variants={item} className="max-w-2xl">
            <div
              className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
            >
              How it works
            </div>
            <h2 className={`mt-5 text-3xl font-semibold tracking-tight sm:text-4xl ${currentTheme.textMain}`}>
              Built around the actual decisions students struggle with.
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {workflowItems.map((step, index) => (
              <motion.div
                key={step.title}
                variants={item}
                className={`rounded-3xl border p-6 ${currentTheme.cardBg} ${currentTheme.border}`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
                >
                  0{index + 1}
                </div>
                <h3 className={`mt-5 text-xl font-semibold ${currentTheme.textMain}`}>
                  {step.title}
                </h3>
                <p className={`mt-3 leading-7 ${currentTheme.textMuted}`}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
        >
          <motion.div variants={item} className="max-w-2xl">
            <div
              className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
            >
              Core modules
            </div>
            <h2 className={`mt-5 text-3xl font-semibold tracking-tight sm:text-5xl ${currentTheme.textMain}`}>
              Four tools. One clear conversion path.
            </h2>
            <p className={`mt-4 text-lg leading-8 ${currentTheme.textMuted}`}>
              The landing page now surfaces product value in a cleaner order:
              strong hero, trust signals, a two-column feature grid, and lower
              friction routes into each tool.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {features.map((feature) => (
              <motion.button
                key={feature.title}
                variants={item}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={feature.onClick}
                className={`group rounded-[28px] border p-7 text-left transition-all ${currentTheme.cardBg} ${currentTheme.border}`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.accent}`}
                  >
                    {feature.icon}
                  </div>
                </div>
                <h3 className={`mt-6 text-2xl font-semibold ${currentTheme.textMain}`}>
                  {feature.title}
                </h3>
                <p className={`mt-3 max-w-xl leading-7 ${currentTheme.textMuted}`}>
                  {feature.description}
                </p>
                <div
                  className={`mt-8 inline-flex items-center gap-2 font-semibold transition-all group-hover:gap-3 ${currentTheme.btnOutlineText}`}
                >
                  {feature.cta}
                  <FiArrowRight />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className={`rounded-[32px] border p-8 sm:p-10 ${currentTheme.cardBg} ${currentTheme.border}`}
          >
            <div
              className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
            >
              One focused workflow
            </div>
            <h2 className={`mt-5 text-3xl font-semibold tracking-tight ${currentTheme.textMain}`}>
              From first shortlist to final preference order, everything stays connected.
            </h2>
            <div className="mt-8 space-y-4">
              {[
                "Prediction gives you a fast starting point based on your expected range.",
                "Cutoff trends help you separate safe options from ambitious ones.",
                "Preference planning and PYQs keep both counseling and preparation in the same place.",
              ].map((point) => (
                <div
                  key={point}
                  className={`flex items-start gap-3 rounded-2xl border p-4 ${currentTheme.cardBg} ${currentTheme.border}`}
                >
                  <FiCheckCircle className={`mt-1 ${currentTheme.primary}`} />
                  <p className={`leading-7 ${currentTheme.textMuted}`}>{point}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`rounded-[32px] border p-8 sm:p-10 ${isDark ? "bg-red-950/30" : "bg-red-50/70"} ${currentTheme.border}`}
          >
            <p className={`text-sm font-medium uppercase tracking-[0.22em] ${currentTheme.textMuted}`}>
              What you can do here
            </p>
            <div className="mt-6 space-y-5">
              {[
                "Check likely colleges and branches from your rank or marks.",
                "Compare category-wise and round-wise cutoff movement.",
                "Build and test stronger preference lists before counseling.",
                "Practice PYQs when you want to switch from planning to revision.",
                "Get quick answers from the FAQ before you begin.",
              ].map((label, index) => (
                <div key={label} className="flex gap-4">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${currentTheme.cardBg} ${currentTheme.border} ${currentTheme.textMain}`}
                  >
                    {index + 1}
                  </div>
                  <p className={`pt-1 leading-7 ${currentTheme.textMain}`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="text-center"
        >
          <motion.div
            variants={item}
            className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${currentTheme.optionActive} ${currentTheme.optionActiveText}`}
          >
            FAQ
          </motion.div>
          <motion.h2
            variants={item}
            className={`mt-5 text-3xl font-semibold tracking-tight sm:text-4xl ${currentTheme.textMain}`}
          >
            Frequently asked questions
          </motion.h2>
        </motion.div>

        <div className="mt-12 space-y-4">
          {faqItems.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`overflow-hidden rounded-[28px] border ${currentTheme.cardBg} ${currentTheme.border}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
                >
                  <span className={`text-lg font-semibold ${currentTheme.textMain}`}>
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`shrink-0 ${currentTheme.textMuted}`}
                  >
                    <FiChevronDown />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <p
                        className={`px-6 pb-6 leading-7 sm:px-7 ${currentTheme.textMuted}`}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className={`rounded-[32px] border p-8 text-center sm:p-10 ${isDark ? "bg-orange-900/10 border-orange-900/30" : "bg-yellow-50 border-yellow-200"} ${currentTheme.border}`}
        >
          <FaHeart className="mx-auto text-4xl text-red-500" />
          <h3 className={`mt-5 text-3xl font-semibold ${currentTheme.textMain}`}>
            Support Our Work
          </h3>
          <p className={`mx-auto mt-4 max-w-2xl leading-7 ${currentTheme.textMuted}`}>
            If you find this platform <span className="font-semibold text-green-600">helpful</span>, consider{" "}
            <span className="font-semibold text-red-600">supporting us</span>.
            Even <span className="font-bold text-yellow-600">Rs. 1</span> will make
            us <span className="font-semibold text-orange-500">smile</span> and help
            us <span className="font-semibold text-blue-500">improve this product</span>.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-5">
            <motion.div
              onClick={handleCopy}
              whileTap={{ scale: 0.98 }}
              className={`flex w-full max-w-md cursor-pointer items-center justify-between rounded-2xl border px-5 py-4 sm:hidden ${currentTheme.cardBg} ${currentTheme.border}`}
            >
              <div className="text-left">
                <p className={`text-xs uppercase tracking-[0.22em] ${currentTheme.textMuted}`}>
                  UPI ID
                </p>
                <p className={`mt-1 font-mono text-sm ${currentTheme.textMain}`}>
                  {upiID}
                </p>
              </div>
              {copied ? (
                <FiCheck className="text-green-500" />
              ) : (
                <FiCopy className={currentTheme.textMuted} />
              )}
            </motion.div>

            <div
              className={`hidden rounded-[28px] border p-5 sm:block ${currentTheme.cardBg} ${currentTheme.border}`}
            >
              <p
                className={`mb-3 flex items-center justify-center text-xs font-bold uppercase tracking-widest ${currentTheme.textMuted}`}
              >
                <FaHeart className="mr-2 text-red-600" />
                Scan to Support
              </p>
              <img
                src="/qr.png"
                alt="UPI QR Code"
                className="h-48 w-48 rounded-2xl bg-white p-2 object-contain"
              />
              <p className={`mt-4 text-xs uppercase tracking-[0.22em] ${currentTheme.textMuted}`}>
                Scan with UPI app
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
