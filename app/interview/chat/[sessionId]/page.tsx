"use client";

import dynamic from "next/dynamic";
import { use, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, SendHorizonal } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  getChatSession,
  getCvContext,
  getInterviewProfile,
  saveChatSession,
  saveResult,
} from "@/lib/client-storage";
import { createEmptyCoverage, createEmptyScores } from "@/lib/scoring";
import type { CandidateProfile, ChatInterviewResponse, InterviewMessage, InterviewState, StartInterviewResponse } from "@/types";

const CandidateSidebar = dynamic(() =>
  import("@/components/CandidateSidebar").then((mod) => mod.CandidateSidebar),
);
const ChatWindow = dynamic(() => import("@/components/ChatWindow").then((mod) => mod.ChatWindow));

export default function InterviewChatPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params);
  const router = useRouter();
  const aliveRef = useRef(true);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [messages, setMessages] = useState<InterviewMessage[]>([]);
  const [state, setState] = useState<InterviewState>({
    questionCount: 0,
    progress: 0,
    status: "active",
    currentEvaluation: createEmptyScores(),
    confidenceLevel: 0,
    coverage: createEmptyCoverage(),
  });
  const [answer, setAnswer] = useState("");
  const [typing, setTyping] = useState(false);
  const [booting, setBooting] = useState(true);
  const [isPending, startTransition] = useTransition();

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const humanTypingDelayMs = (text: string) => {
    const length = text.trim().length;
    const base = 450;
    const perChar = 6;
    const jitter = Math.floor(Math.random() * 120);
    return Math.min(1100, base + length * perChar + jitter);
  };

  // Reset all state when sessionId changes — guarantees isolation
  useEffect(() => {
    setMessages([]);
    setAnswer("");
    setTyping(false);
    setState({
      questionCount: 0,
      progress: 0,
      status: "active",
      currentEvaluation: createEmptyScores(),
      confidenceLevel: 0,
      coverage: createEmptyCoverage(),
    });
    setProfile(null);
    setBooting(true);
  }, [sessionId]);

  useEffect(() => {
    aliveRef.current = true;

    const boot = async () => {
      // All reads are keyed by sessionId — no cross-candidate leaks possible
      const currentProfile = getInterviewProfile(sessionId);

      if (!currentProfile) {
        toast.error("Sesi kandidat tidak ditemukan.");
        router.replace("/interview/setup");
        return;
      }

      setProfile(currentProfile);

      // Resume existing session if present
      const existing = getChatSession(sessionId);
      if (existing.messages.length && existing.state) {
        setMessages(existing.messages);
        setState(existing.state);
        setBooting(false);
        return;
      }

      const cvContext = getCvContext(sessionId);
      setTyping(true);

      try {
        const response = await fetch("/api/interview/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ candidate: currentProfile, cvContext }),
        });

        const json = (await response.json()) as StartInterviewResponse & { error?: string };
        if (!response.ok) {
          throw new Error(json.error || "Gagal memulai wawancara.");
        }

        await sleep(humanTypingDelayMs(json.message.content));
        if (!aliveRef.current) return;

        setMessages([json.message]);
        setState(json.state);
        saveChatSession(sessionId, [json.message], json.state);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Gagal memulai wawancara.");
      } finally {
        if (aliveRef.current) {
          setTyping(false);
          setBooting(false);
        }
      }
    };

    void boot();

    return () => {
      aliveRef.current = false;
    };
  }, [router, sessionId]);

  const handleSend = () => {
    if (!answer.trim() || !profile) return;

    const userMessage: InterviewMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: answer.trim(),
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setAnswer("");
    setTyping(true);

    startTransition(async () => {
      try {
        const cvContext = getCvContext(sessionId);
        const response = await fetch("/api/interview/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            candidate: profile,
            latestAnswer: userMessage.content,
            cvContext,
            history: nextHistory,
          }),
        });

        const json = (await response.json()) as ChatInterviewResponse & { error?: string };

        if (!response.ok) {
          throw new Error(json.error || "Gagal melanjutkan wawancara.");
        }

        if (json.status === "completed" && json.result) {
          saveResult(sessionId, {
            ...json.result,
            transcript: json.result.transcript,
          });
          saveChatSession(sessionId, nextHistory, json.state);
          // Fire-and-forget: delete the server-side vector store for this session
          void fetch(`/api/cleanup?sessionId=${encodeURIComponent(sessionId)}`, { method: "DELETE" });
          router.push(`/result/${sessionId}`);
          return;
        }

        if (json.message) {
          await sleep(humanTypingDelayMs(json.message.content));
          const updatedMessages = [...nextHistory, json.message];
          setMessages(updatedMessages);
          setState(json.state);
          saveChatSession(sessionId, updatedMessages, json.state);
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Gagal mengirim jawaban.");
      } finally {
        setTyping(false);
      }
    });
  };

  if (!profile) return null;

  return (
    <main className="min-h-screen bg-background-secondary px-6 py-8">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[320px_1fr]">
        <CandidateSidebar profile={profile} state={state} />
        <div className="space-y-6">
          <ChatWindow messages={messages} typing={typing || booting} />
          <Card>
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row">
              <Textarea
                placeholder="Tulis jawaban kamu di sini…"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                className="min-h-[96px]"
              />
              <Button onClick={handleSend} size="lg" className="sm:self-end" disabled={isPending || typing || booting}>
                {isPending || typing ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizonal className="h-4 w-4" />}
                <span className="ml-2">Kirim</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
