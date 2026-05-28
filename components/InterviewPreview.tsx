"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Bot, User, Sparkles, ThumbsUp, BarChart2 } from "lucide-react";

const conversation = [
  {
    role: "ai",
    message:
      "Hai Budi, terima kasih sudah meluangkan waktu. Proyek terakhir apa yang paling kamu banggakan?",
  },
  {
    role: "user",
    message:
      "Tentu! Di Tokopedia, saya memimpin redesain alur onboarding merchant. Saya mengkoordinasikan antara engineering, desain, dan legal untuk mengurangi waktu onboarding dari 14 hari menjadi 3 hari, yang meningkatkan tingkat aktivasi sebesar 32%.",
  },
  {
    role: "ai",
    message:
      "Menarik, jadi kamu memimpin onboarding dan koordinasi lintas tim. Tantangan terbesar saat menyelaraskan stakeholder waktu itu apa?",
  },
  {
    role: "user",
    message:
      "Pertanyaan yang bagus. Kami perlu mengotomatisasi verifikasi KYC sambil tetap mematuhi regulasi OJK. Saya bekerja langsung dengan tim hukum untuk memetakan data apa yang bisa dikumpulkan secara digital versus yang memerlukan tinjauan manual.",
  },
];

const scoreMetrics = [
  { label: "Teknis", score: 92, color: "bg-primary" },
  { label: "Komunikasi", score: 88, color: "bg-secondary" },
  { label: "Pemecahan Masalah", score: 95, color: "bg-success" },
  { label: "Pemikiran Strategis", score: 90, color: "bg-purple-500 dark:bg-purple-400" },
];

export function InterviewPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [activeMsg, setActiveMsg] = useState<number | null>(null);

  return (
    <section ref={ref} id="demo" className="bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-40 dark:opacity-20 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-3.5 py-1.5 mb-6">
            <Sparkles className="h-3 w-3 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              Wawancara AI Langsung
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight text-balance">
            Lihat pewawancara AI{" "}
            <span className="gradient-text">beraksi.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground-secondary leading-relaxed">
            Percakapan terstruktur dan adaptif yang disesuaikan dengan latar belakang setiap kandidat.
            Konsisten, profesional, dan selalu memberikan wawasan berharga.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 max-w-5xl mx-auto">
          {/* Jendela Chat */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl border border-card-border bg-card-bg shadow-mockup overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-card-border bg-background-secondary px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Pewawancara AI HireMind</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-success" />
                  <p className="text-[10px] text-foreground-muted">
                    Mewawancarai Budi Santoso · Software Engineer
                  </p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                <span className="text-[10px] font-medium text-success">Langsung</span>
              </div>
            </div>

            <div className="p-5 space-y-4 max-h-96 overflow-y-auto">
              {conversation.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.18, duration: 0.4 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  onMouseEnter={() => setActiveMsg(i)}
                  onMouseLeave={() => setActiveMsg(null)}
                >
                  <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl ${
                    msg.role === "ai"
                      ? "bg-primary text-white"
                      : "bg-background-secondary text-foreground-secondary border border-card-border"
                  }`}>
                    {msg.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>

                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed transition-all duration-200 cursor-default ${
                    msg.role === "ai"
                      ? "bg-background-secondary text-foreground border border-card-border rounded-tl-sm"
                      : "bg-primary text-white rounded-tr-sm"
                  } ${activeMsg === i ? "shadow-card" : ""}`}>
                    {msg.message}
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.4, duration: 0.4 }}
                className="flex gap-3"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-background-secondary border border-card-border px-4 py-3">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay, ease: "easeInOut" }}
                      className="h-1.5 w-1.5 rounded-full bg-foreground-muted"
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="border-t border-card-border bg-background-secondary px-5 py-4">
              <div className="flex items-center gap-3 rounded-xl border border-card-border bg-card-bg px-4 py-2.5 shadow-sm">
                <span className="flex-1 text-sm text-foreground-muted">Kandidat sedang mengetik...</span>
                <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center cursor-pointer">
                  <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Panel Skor */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-card-border bg-card-bg p-5 shadow-card">
              <div className="flex items-center gap-2 mb-5">
                <BarChart2 className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Evaluasi Langsung</h3>
              </div>
              <div className="space-y-4">
                {scoreMetrics.map((metric, i) => (
                  <motion.div key={metric.label} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 + i * 0.1 }} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-foreground-secondary">{metric.label}</span>
                      <span className="text-xs font-bold text-foreground">{metric.score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-background-tertiary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${metric.score}%` } : {}}
                        transition={{ duration: 1, delay: 0.8 + i * 0.12, ease: "easeOut" }}
                        className={`h-full rounded-full ${metric.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skor keseluruhan */}
            <div className="rounded-2xl border border-card-border bg-card-bg p-5 shadow-card text-center">
              <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3">
                Skor AI Keseluruhan
              </p>
              <div className="relative mx-auto w-20 h-20">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="var(--border)" strokeWidth="2.5" />
                  <motion.path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="url(#scoreGrad)" strokeWidth="2.5" strokeLinecap="round"
                    initial={{ strokeDasharray: "0, 100" }}
                    animate={inView ? { strokeDasharray: "91, 100" } : {}}
                    transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-foreground">91</span>
                  <span className="text-[9px] text-foreground-muted font-medium">/100</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 px-3 py-2">
                <ThumbsUp className="h-3.5 w-3.5 text-success" />
                <span className="text-xs font-bold text-success">Sangat Direkomendasikan</span>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-primary-light p-4">
              <p className="text-[10px] font-semibold text-primary uppercase tracking-wide mb-1.5">
                Wawasan AI
              </p>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                Kandidat menunjukkan dampak terukur dengan hasil terkuantifikasi (peningkatan aktivasi 32%).
                Kolaborasi lintas fungsi yang kuat dan kesadaran kepatuhan regulasi tercatat.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
