"use client";

import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, User2 } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TypingIndicator } from "@/components/TypingIndicator";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import type { InterviewMessage } from "@/types";

export function ChatWindow({
  messages,
  typing,
}: {
  messages: InterviewMessage[];
  typing: boolean;
}) {
  const bottomRef = useAutoScroll<HTMLDivElement>([messages, typing]);

  return (
    <Card className="flex h-[calc(100vh-12rem)] supports-[height:100dvh]:h-[calc(100dvh-12rem)] flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b border-card-border bg-background-secondary px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">HireMind Recruiter</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-success" />
              <p className="text-xs text-foreground-muted">Wawancara Berlangsung</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
        <AnimatePresence initial={false}>
          {messages.map((message) => {
            const isAssistant = message.role === "assistant";
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex gap-3 sm:gap-4 ${isAssistant ? "justify-start" : "justify-end"}`}
              >
                {/* AI avatar */}
                {isAssistant && (
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white self-start mt-1">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 sm:px-5 sm:py-4 ${
                    isAssistant
                      ? "lg:max-w-[52ch] rounded-tl-sm bg-background-tertiary border border-card-border text-foreground"
                      : "lg:max-w-[58ch] rounded-tr-sm bg-primary text-white"
                  }`}
                >
                  <div
                    className={`mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest ${
                      isAssistant ? "text-foreground-muted" : "text-white/70"
                    }`}
                  >
                    {isAssistant ? (
                      <>Recruiter</>
                    ) : (
                      <>
                        <User2 className="h-3 w-3" />
                        Kandidat
                      </>
                    )}
                  </div>
                  <div className="text-[15px] leading-7 break-words">
                    <ReactMarkdown
                      components={{
                        p: (props) => <p className="m-0 leading-7" {...props} />,
                        ul: (props) => <ul className="my-2 ml-5 list-disc space-y-1" {...props} />,
                        ol: (props) => <ol className="my-2 ml-5 list-decimal space-y-1" {...props} />,
                        li: (props) => <li className="leading-7" {...props} />,
                        a: (props) => (
                          <a
                            className={`${isAssistant ? "text-primary" : "text-white underline"} underline-offset-2`}
                            target="_blank"
                            rel="noreferrer"
                            {...props}
                          />
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>

                {/* User avatar */}
                {!isAssistant && (
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-background-secondary border border-card-border text-foreground-secondary self-start mt-1">
                    <User2 className="h-4 w-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {typing ? <TypingIndicator /> : null}

        {!messages.length ? (
          <div className="space-y-4 animate-pulse">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="ml-auto h-16 w-3/4" />
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>
    </Card>
  );
}
