"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Star, TrendingUp, Users, Zap,
  BarChart3, MessageSquare, FileText, Clock,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const candidates = [
  {
    name: "Rina Kusuma",
    role: "Senior Product Manager",
    score: 94,
    status: "Direkomendasikan",
    statusColor: "text-success bg-green-50 dark:bg-green-900/20",
    tags: ["Strategis", "Data-driven", "Kepemimpinan"],
    avatar: "RK",
    avatarColor: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    name: "Budi Santoso",
    role: "Full Stack Engineer",
    score: 88,
    status: "Wawancara",
    statusColor: "text-secondary bg-sky-50 dark:bg-sky-900/20",
    tags: ["React", "Node.js", "System Design"],
    avatar: "BS",
    avatarColor: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    name: "Dewi Rahayu",
    role: "UX Designer",
    score: 79,
    status: "Ditinjau",
    statusColor: "text-warning bg-amber-50 dark:bg-amber-900/20",
    tags: ["Figma", "Riset", "Prototipe"],
    avatar: "DR",
    avatarColor: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  },
];

const stats = [
  { icon: Users, value: "2.400+", label: "Kandidat diproses" },
  { icon: TrendingUp, value: "68%", label: "Rekrutmen lebih cepat" },
  { icon: Zap, value: "4.9★", label: "Rating pelanggan" },
];

export function Hero() {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-background">
        <div className="absolute inset-0 bg-hero-gradient pointer-events-none opacity-60 dark:opacity-30" />
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8 md:pt-24 md:pb-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Kiri: Konten */}
            <div>
              <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-3.5 py-1.5 mb-8"
              >
                <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-soft" />
                <span className="text-xs font-semibold text-primary tracking-wide uppercase">
                  Rekrutmen Berbasis AI
                </span>
              </motion.div>

              <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] text-balance"
              >
                Berhenti buang waktu menyaring{" "}
                <span className="gradient-text">kandidat yang salah.</span>
              </motion.h1>

              <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
                className="mt-6 text-lg leading-relaxed text-foreground-secondary max-w-lg"
              >
                HireMind membantu tim HR menganalisis CV, melakukan wawancara berbasis AI,
                dan mengidentifikasi kandidat terbaik lebih cepat — sehingga Anda bisa fokus
                pada orang, bukan dokumen.
              </motion.p>

              <motion.ul custom={3} variants={fadeUp} initial="hidden" animate="visible"
                className="mt-6 space-y-2.5"
              >
                {[
                  "Saring 10x lebih banyak kandidat tanpa tambah tim",
                  "Dapatkan evaluasi konsisten dan bebas bias setiap saat",
                  "Kurangi waktu rekrutmen hingga 68%",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground-secondary">{item}</span>
                  </li>
                ))}
              </motion.ul>

              <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible"
                className="mt-10 flex flex-col sm:flex-row gap-3"
              >
                <Link href="/interview/setup" id="hero-cta-primary"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-button transition-all duration-200 hover:bg-primary-hover hover:shadow-button-hover hover:-translate-y-0.5"
                >
                  Coba Asisten HR AI
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#cara-kerja" id="hero-cta-secondary"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-card-border bg-card-bg px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:bg-background-secondary hover:-translate-y-0.5"
                >
                  Lihat Cara Kerjanya
                </Link>
              </motion.div>

              <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible"
                className="mt-8 flex items-center gap-4"
              >
                <div className="flex -space-x-2">
                  {[
                    { init: "AR", color: "#6366f1" },
                    { init: "BP", color: "#0ea5e9" },
                    { init: "CS", color: "#10b981" },
                    { init: "DW", color: "#f59e0b" },
                  ].map(({ init, color }) => (
                    <div key={init}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card-bg text-[10px] font-bold text-white"
                      style={{ backgroundColor: color }}
                    >{init}</div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-foreground-muted mt-0.5">
                    Dipercaya oleh 500+ tim HR di seluruh Indonesia
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Kanan: Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="relative"
            >
              <div className="absolute -inset-8 bg-blue-radial opacity-30 dark:opacity-20 rounded-4xl blur-2xl" />

              <div className="relative rounded-3xl border border-card-border bg-card-bg shadow-mockup overflow-hidden">
                {/* Header mockup */}
                <div className="border-b border-card-border bg-background-secondary px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                        <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      </div>
                      <span className="text-xs font-medium text-foreground-muted">Dashboard HireMind</span>
                    </div>
                    <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
                      <BarChart3 className="h-3 w-3 text-primary" />
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* Statistik */}
                  <div className="grid grid-cols-3 gap-3">
                    {stats.map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-background-secondary p-3 text-center">
                        <stat.icon className="h-4 w-4 text-primary mx-auto mb-1" />
                        <p className="text-lg font-bold text-foreground leading-none">{stat.value}</p>
                        <p className="text-[10px] text-foreground-muted mt-0.5 leading-tight">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Pipeline Kandidat</h3>
                    <span className="text-xs text-foreground-muted">3 aktif</span>
                  </div>

                  {/* Kartu kandidat */}
                  <div className="space-y-3">
                    {candidates.map((c, i) => (
                      <motion.div key={c.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
                        className="flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-3 hover:border-primary/30 hover:shadow-card transition-all duration-200 cursor-pointer"
                      >
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold flex-shrink-0 ${c.avatarColor}`}>
                          {c.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold text-foreground truncate">{c.name}</p>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.statusColor}`}>{c.status}</span>
                          </div>
                          <p className="text-[10px] text-foreground-muted truncate mt-0.5">{c.role}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex-1 h-1.5 rounded-full bg-background-tertiary overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${c.score}%` }}
                                transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                              />
                            </div>
                            <span className="text-[10px] font-bold text-primary">{c.score}%</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* AI Rekomendasi */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className="flex items-start gap-3 rounded-xl bg-primary-light border border-primary/20 p-3"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary flex-shrink-0">
                      <MessageSquare className="h-3.5 w-3.5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-primary uppercase tracking-wide">
                        Rekomendasi AI
                      </p>
                      <p className="text-xs text-foreground-secondary mt-0.5 leading-relaxed">
                        Rina Kusuma menunjukkan sinyal kepemimpinan yang kuat. Direkomendasikan untuk tahap wawancara akhir.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Badge mengambang */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 rounded-2xl bg-card-bg border border-card-border shadow-card-hover px-4 py-3 z-10"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-success" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">+68%</p>
                    <p className="text-[10px] text-foreground-muted">Rekrutmen lebih cepat</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-4 -left-4 rounded-2xl bg-card-bg border border-card-border shadow-card-hover px-4 py-3 z-10"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-primary-light flex items-center justify-center">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">CV Dianalisis</p>
                    <p className="text-[10px] text-success font-medium">Kesesuaian: 94%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-1/2 -right-8 -translate-y-1/2 rounded-2xl bg-card-bg border border-card-border shadow-card-hover px-3 py-2.5 z-10 hidden xl:block"
              >
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-secondary" />
                  <div>
                    <p className="text-[10px] font-bold text-foreground">3 jam dihemat</p>
                    <p className="text-[10px] text-foreground-muted">hari ini</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="h-12 bg-gradient-to-b from-transparent to-background-secondary" />
      </section>
    </main>
  );
}
