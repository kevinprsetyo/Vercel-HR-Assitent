"use client";

import { motion } from "framer-motion";
import { FileSearch, Gauge, MessagesSquare } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    iconBg: "bg-blue-50",
    iconColor: "text-primary",
    title: "Smart CV Analysis",
    description:
      "Instantly understand each candidate's experience, skills, and achievements without reading through every page manually.",
  },
  {
    icon: MessagesSquare,
    iconBg: "bg-sky-50",
    iconColor: "text-secondary",
    title: "Adaptive AI Interviews",
    description:
      "Tailored questions based on the role and candidate background. Structured follow-ups that reveal real capabilities.",
  },
  {
    icon: Gauge,
    iconBg: "bg-emerald-50",
    iconColor: "text-success",
    title: "Actionable Hiring Scores",
    description:
      "Get a clear, objective scorecard covering leadership, communication, and technical skills — ready for your hiring decision.",
  },
];

export function FeatureCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {features.map((feature, i) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="premium-card p-6 group"
        >
          <div
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${feature.iconBg} mb-4 transition-transform duration-200 group-hover:scale-110`}
          >
            <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
          </div>
          <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
          <p className="text-sm leading-relaxed text-foreground-muted">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
