"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const perks = [
  "Tanpa kartu kredit",
  "Uji coba gratis 14 hari",
  "Siap dalam 5 menit",
];

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative overflow-hidden bg-background">
      <div className="h-px bg-gradient-to-r from-transparent via-card-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-cta-gradient" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-white/5 blur-2xl" />
          </div>
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }} />

          <div className="relative px-8 py-20 md:px-16 md:py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 mb-8 backdrop-blur-sm"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-semibold text-white/90 uppercase tracking-wide">
                Mulai gratis hari ini
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight text-balance max-w-2xl mx-auto"
            >
              Mulai rekrut lebih cerdas dengan bantuan AI.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-5 text-lg text-white/80 max-w-xl mx-auto leading-relaxed"
            >
              Bergabung dengan 500+ tim HR yang sudah menggunakan HireMind untuk menemukan
              talenta terbaik lebih cepat, dengan kepercayaan diri lebih tinggi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/interview/setup" id="cta-section-button"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-primary shadow-[0_4px_24px_rgba(255,255,255,0.3)] transition-all duration-200 hover:shadow-[0_8px_40px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 hover:bg-white/95"
              >
                Coba Simulasi Wawancara
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#cara-kerja"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-sm px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5"
              >
                Lihat cara kerjanya
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-6"
            >
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-white/70" />
                  <span className="text-sm text-white/80 font-medium">{perk}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
