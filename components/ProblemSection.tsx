"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Inbox, RefreshCw, AlertTriangle, Search } from "lucide-react";

const painPoints = [
  {
    icon: Inbox,
    iconBg: "bg-red-50 dark:bg-red-900/20",
    iconColor: "text-red-500 dark:text-red-400",
    title: "Kewalahan oleh ratusan CV",
    description:
      "Tim Anda menghabiskan lebih banyak waktu menyortir resume daripada berbicara dengan kandidat terbaik. Talenta penting bisa terlewat begitu saja.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-amber-50 dark:bg-amber-900/20",
    iconColor: "text-amber-500 dark:text-amber-400",
    title: "Penyaringan manual yang repetitif",
    description:
      "Mengajukan pertanyaan yang sama berulang kali. Rekruter kelelahan mengerjakan tugas berulang yang seharusnya bisa diotomatisasi.",
  },
  {
    icon: AlertTriangle,
    iconBg: "bg-orange-50 dark:bg-orange-900/20",
    iconColor: "text-orange-500 dark:text-orange-400",
    title: "Evaluasi wawancara tidak konsisten",
    description:
      "Setiap pewawancara menilai secara berbeda. Intuisi menggantikan evaluasi terstruktur, menghasilkan keputusan rekrutmen yang tidak dapat diandalkan.",
  },
  {
    icon: Search,
    iconBg: "bg-purple-50 dark:bg-purple-900/20",
    iconColor: "text-purple-500 dark:text-purple-400",
    title: "Sulit menemukan kandidat yang tepat",
    description:
      "Tanpa data yang objektif, hampir mustahil mengetahui dengan pasti kandidat mana yang benar-benar cocok dengan peran dan budaya perusahaan.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="masalah" className="bg-background-secondary relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 px-3.5 py-1.5 mb-6">
            <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
              Realita Rekrutmen
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight text-balance">
            Merekrut orang hebat tidak seharusnya terasa seperti{" "}
            <span className="text-foreground-muted">mencari jarum dalam tumpukan jerami.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground-secondary leading-relaxed">
            Setiap tim HR yang kami ajak bicara menghadapi frustrasi yang sama. Apakah ini terdengar familiar?
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="premium-card p-6 group"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${point.iconBg} mb-4 transition-transform duration-200 group-hover:scale-110`}>
                <point.icon className={`h-5 w-5 ${point.iconColor}`} />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">{point.title}</h3>
              <p className="text-sm text-foreground-muted leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex items-center gap-6"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-card-border to-transparent" />
          <p className="text-sm font-medium text-foreground-muted text-center whitespace-nowrap px-4">
            Ada cara yang lebih cerdas untuk merekrut
          </p>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-card-border to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
