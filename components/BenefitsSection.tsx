"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Target, BarChart3, HeartHandshake, Clock4, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: Rocket,
    iconBg: "from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10",
    iconColor: "text-primary",
    title: "Penyaringan Kandidat Lebih Cepat",
    description:
      "Kurangi waktu penyaringan hingga 80%. Tinjau ringkasan evaluasi AI alih-alih membaca setiap resume secara manual, sehingga tim Anda fokus pada yang terbaik.",
    metric: "80% lebih cepat",
    metricColor: "text-primary bg-primary-light",
  },
  {
    icon: Target,
    iconBg: "from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/10",
    iconColor: "text-success",
    title: "Keputusan Perekrutan Lebih Baik",
    description:
      "Buat penawaran dengan percaya diri berdasarkan data objektif. Wawasan wawancara AI mengungkap kemampuan nyata kandidat melampaui resume yang dipoles.",
    metric: "2x lebih akurat",
    metricColor: "text-success bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: BarChart3,
    iconBg: "from-sky-50 to-sky-100/50 dark:from-sky-900/20 dark:to-sky-800/10",
    iconColor: "text-secondary",
    title: "Evaluasi Wawancara Konsisten",
    description:
      "Setiap kandidat dinilai dengan kriteria yang sama, setiap saat. Eliminasi bias pewawancara dan ciptakan proses yang adil dan berulang untuk seluruh tim.",
    metric: "100% konsisten",
    metricColor: "text-secondary bg-sky-50 dark:bg-sky-900/20",
  },
  {
    icon: HeartHandshake,
    iconBg: "from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-800/10",
    iconColor: "text-purple-600 dark:text-purple-400",
    title: "Pengalaman Kandidat Lebih Baik",
    description:
      "Wawancara AI terstruktur terasa profesional dan adil. Kandidat menghargai pertanyaan yang terpikirkan dibandingkan penyaringan generik.",
    metric: "Rating 4.8★",
    metricColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20",
  },
  {
    icon: Clock4,
    iconBg: "from-amber-50 to-amber-100/50 dark:from-amber-900/20 dark:to-amber-800/10",
    iconColor: "text-warning",
    title: "Beban Rekruter Berkurang",
    description:
      "Bebaskan tim HR dari tugas-tugas repetitif. Biarkan AI menangani penyaringan awal agar rekruter Anda fokus pada hubungan dan kecocokan budaya.",
    metric: "12 jam/minggu dihemat",
    metricColor: "text-warning bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: ShieldCheck,
    iconBg: "from-rose-50 to-rose-100/50 dark:from-rose-900/20 dark:to-rose-800/10",
    iconColor: "text-danger",
    title: "Dokumentasi Siap Audit",
    description:
      "Setiap wawancara direkam dan diberi skor. Bangun rekam jejak perekrutan yang defensibel dan transparan untuk melindungi perusahaan Anda.",
    metric: "Jejak audit lengkap",
    metricColor: "text-danger bg-red-50 dark:bg-red-900/20",
  },
];

export function BenefitsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="fitur" className="bg-background-secondary relative">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 px-3.5 py-1.5 mb-6">
            <span className="text-xs font-semibold text-success uppercase tracking-wide">
              Dampak Nyata untuk Bisnis
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight text-balance">
            Hasil nyata untuk tim{" "}
            <span className="gradient-text">rekrutmen yang nyata.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground-secondary leading-relaxed">
            HireMind bukan sekadar alat — ini adalah cara tim HR modern mendapatkan keunggulan kompetitif dalam akuisisi talenta.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group relative"
            >
              <div className="h-full rounded-2xl border border-card-border bg-card-bg p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                <div className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r ${benefit.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.iconBg} mb-5 transition-transform duration-200 group-hover:scale-110`}>
                  <benefit.icon className={`h-6 w-6 ${benefit.iconColor}`} strokeWidth={1.8} />
                </div>

                <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold mb-3 ${benefit.metricColor}`}>
                  {benefit.metric}
                </span>

                <h3 className="text-base font-bold text-foreground mb-2 leading-snug">{benefit.title}</h3>
                <p className="text-sm text-foreground-muted leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
