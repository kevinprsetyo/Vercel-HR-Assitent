"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Brain, Award, ArrowDown } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    iconBg: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-primary",
    borderColor: "border-blue-100 dark:border-blue-800",
    glowColor: "hover:shadow-[0_8px_40px_rgba(37,99,235,0.12)]",
    title: "Unggah CV Kandidat",
    description:
      "Cukup unggah file PDF resume. HireMind langsung mengurai dan memahami seluruh latar belakang kandidat — pengalaman, keahlian, pencapaian, dan lainnya.",
    detail: "Mendukung PDF · Pemrosesan instan · Penyimpanan aman",
  },
  {
    step: "02",
    icon: Brain,
    iconBg: "bg-sky-50 dark:bg-sky-900/20",
    iconColor: "text-secondary",
    borderColor: "border-sky-100 dark:border-sky-800",
    glowColor: "hover:shadow-[0_8px_40px_rgba(14,165,233,0.12)]",
    title: "AI Menganalisis Pengalaman & Keahlian",
    description:
      "AI kami melakukan wawancara terstruktur yang disesuaikan dengan posisi dan latar belakang kandidat, mengevaluasi kompetensi dengan kriteria penilaian yang konsisten.",
    detail: "Pertanyaan khusus peran · Follow-up adaptif · Evaluasi STAR",
  },
  {
    step: "03",
    icon: Award,
    iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
    iconColor: "text-success",
    borderColor: "border-emerald-100 dark:border-emerald-800",
    glowColor: "hover:shadow-[0_8px_40px_rgba(16,185,129,0.12)]",
    title: "Terima Rekomendasi Perekrutan",
    description:
      "Dapatkan laporan kandidat lengkap dengan wawasan wawancara yang dihasilkan AI, skor keahlian, dan rekomendasi perekrutan yang jelas untuk keputusan yang percaya diri.",
    detail: "Scorecard detail · Transkrip wawancara · Verdict Terima/Tolak",
  },
];

export function SolutionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="cara-kerja" className="bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-card-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-3.5 py-1.5 mb-6">
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              Cara Kerja HireMind
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight text-balance">
            Tiga langkah menuju keputusan{" "}
            <span className="gradient-text">rekrutmen yang lebih cerdas.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground-secondary leading-relaxed">
            Dari CV mentah hingga rekomendasi perekrutan dalam hitungan menit, bukan jam.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative group"
            >
              <div className={`relative rounded-3xl border ${step.borderColor} bg-card-bg p-8 shadow-card transition-all duration-300 ${step.glowColor} hover:-translate-y-1.5`}>
                <div className="absolute -top-3.5 left-6">
                  <span className="inline-block rounded-full bg-card-bg border border-card-border px-3 py-0.5 text-xs font-bold text-foreground-muted shadow-sm">
                    Langkah {step.step}
                  </span>
                </div>

                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${step.iconBg} mb-6 transition-all duration-300 group-hover:scale-110`}>
                  <step.icon className={`h-7 w-7 ${step.iconColor}`} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-3 leading-snug">{step.title}</h3>
                <p className="text-sm text-foreground-secondary leading-relaxed mb-6">{step.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {step.detail.split(" · ").map((tag) => (
                    <span key={tag} className="inline-block rounded-lg bg-background-secondary px-2.5 py-1 text-[10px] font-medium text-foreground-muted">
                      {tag}
                    </span>
                  ))}
                </div>

                {i < steps.length - 1 && (
                  <div className="md:hidden flex justify-center mt-6">
                    <ArrowDown className="h-5 w-5 text-foreground-muted" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
