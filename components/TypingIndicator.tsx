import { Bot } from "lucide-react";
import { motion } from "framer-motion";

export function TypingIndicator() {
  return (
    <div className="flex gap-3 justify-start">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white self-start mt-1">
        <Bot className="h-4 w-4" />
      </div>
      <div className="max-w-[85%] sm:max-w-[75%] lg:max-w-[52ch] rounded-2xl rounded-tl-sm bg-background-tertiary border border-card-border px-4 py-3 sm:px-5 sm:py-4">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-foreground-muted">
          Recruiter
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[0, 0.2, 0.4].map((delay, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-1.5 rounded-full bg-foreground-muted"
              />
            ))}
          </div>
          <span className="text-[15px] leading-7 text-foreground-muted">Sedang mengetik...</span>
        </div>
      </div>
    </div>
  );
}
