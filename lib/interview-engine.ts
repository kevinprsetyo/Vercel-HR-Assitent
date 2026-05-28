import { z } from "zod";

import { MAX_INTERVIEW_QUESTIONS, MIN_INTERVIEW_QUESTIONS } from "@/lib/constants";
import { askOllama } from "@/lib/ollama";
import {
  continueInterviewPrompt,
  interviewSystemPrompt,
  startInterviewPrompt,
} from "@/lib/prompts";
import { retrieveCvContext } from "@/lib/rag";
import { clearMemoryVectorStore } from "@/lib/rag";
import { createEmptyCoverage, createEmptyScores } from "@/lib/scoring";
import type {
  CandidateProfile,
  ChatInterviewResponse,
  InterviewMessage,
  InterviewResult,
  InterviewState,
  StartInterviewResponse,
} from "@/types";
import type { EvaluationScores } from "@/types";

// ─── Zod schema ───────────────────────────────────────────────────────────────
const scoresSchema = z.object({
  technicalScore: z.number().min(0).max(100),
  communicationScore: z.number().min(0).max(100),
  problemSolvingScore: z.number().min(0).max(100),
  leadershipScore: z.number().min(0).max(100),
  confidenceScore: z.number().min(0).max(100),
  roleRelevanceScore: z.number().min(0).max(100),
  hardSkill: z.object({
    domainKnowledge: z.number().min(0).max(100),
    workflowProficiency: z.number().min(0).max(100),
    roleCompetency: z.number().min(0).max(100),
  }),
  softSkill: z.object({
    communication: z.number().min(0).max(100),
    teamwork: z.number().min(0).max(100),
    leadership: z.number().min(0).max(100),
    adaptability: z.number().min(0).max(100),
    confidence: z.number().min(0).max(100),
  }),
});

const coverageSchema = z.object({
  introduction: z.boolean(),
  hardSkillCovered: z.boolean(),
  softSkillCovered: z.boolean(),
  problemSolvingCovered: z.boolean(),
});

const detailedSummarySchema = z.object({
  overallEvaluation: z.string(),
  positionRelevance: z.string(),
  technicalAssessment: z.string(),
  softSkillAssessment: z.string(),
  communicationAssessment: z.string(),
  problemSolvingAssessment: z.string(),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  recruiterNotes: z.string(),
  recommendationReasoning: z.string(),
});

const evaluationSchema = z.object({
  nextQuestion: z.string(),
  reasoning: z.string(),
  currentPhase: z.enum(["introduction", "hardSkill", "softSkill", "closing"]),
  scores: scoresSchema,
  confidenceLevel: z.number().min(0).max(100),
  coverage: coverageSchema,
  detailedSummary: detailedSummarySchema.optional().nullable(),
  recommendation: z.enum(["Direkomendasikan", "Dipertimbangkan", "Ditolak"]),
  shouldStop: z.boolean(),
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
type AnswerQuality = "low" | "medium" | "high";

function sanitize(s: string) {
  return s.replace(/\s+/g, " ").trim();
}

function assessAnswerQuality(answer: string): AnswerQuality {
  const words = sanitize(answer).toLowerCase().split(/\s+/).filter(Boolean);
  const wc = words.length;
  let score = 0;

  if (wc >= 20) score++;
  if (wc >= 60) score++;
  if (/\b\d{1,4}(?:[.,]\d+)?%?\b/.test(answer)) score++;
  if (/\b(hari|minggu|bulan|tahun|jam|menit)\b/i.test(answer)) score++;
  if (
    /\b(saya|kami)\b.*\b(membuat|memimpin|mengembangkan|menyelesaikan|mengelola|meningkatkan|mengurangi|berhasil)\b/i.test(
      answer,
    )
  )
    score++;
  if (
    /\b(react|node|typescript|python|java|docker|kubernetes|aws|figma|sql|excel|crm|sap|jira|notion|trello|canva|adobe)\b/i.test(
      answer,
    )
  )
    score++;

  if (score >= 4) return "high";
  if (score >= 2) return "medium";
  return "low";
}

function getCoveredAreas(history: InterviewMessage[]): string[] {
  const text = history
    .filter((m) => m.role === "assistant")
    .map((m) => m.content.toLowerCase())
    .join(" ");

  const covered: string[] = [];
  if (/\b(proyek|project|pengalaman|latar belakang)\b/.test(text)) covered.push("konteks umum");
  if (/\b(peran|tanggung jawab|kontribusi)\b/.test(text)) covered.push("peran & tanggung jawab");
  if (/\b(teknologi|tools|workflow|proses|sistem)\b/.test(text)) covered.push("hard skill / domain");
  if (/\b(tim|kolaborasi|kerja sama|konflik)\b/.test(text)) covered.push("kerja tim");
  if (/\b(tekanan|deadline|prioritas|tantangan)\b/.test(text)) covered.push("soft skill / tekanan");
  if (/\b(solusi|mengatasi|menyelesaikan)\b/.test(text)) covered.push("problem solving");
  if (/\b(komunikasi|presentasi|menyampaikan)\b/.test(text)) covered.push("komunikasi");
  return covered;
}

function determinePhase(questionCount: number, coverage: ReturnType<typeof createEmptyCoverage>): string {
  if (questionCount <= 2) return "introduction";
  if (!coverage.hardSkillCovered && questionCount <= 6) return "hardSkill";
  if (!coverage.softSkillCovered && questionCount <= 9) return "softSkill";
  return "closing";
}

function extractJsonPayload(raw: string): string {
  const fenced = raw.match(/```json\s*([\s\S]*?)```/i)?.[1];
  const candidate = fenced ?? raw;
  const first = candidate.indexOf("{");
  const last = candidate.lastIndexOf("}");
  if (first === -1 || last === -1) throw new Error("Model tidak mengembalikan JSON valid.");
  return candidate.slice(first, last + 1);
}

function buildFallbackQuestion(phase: string, name: string): string {
  const ack = ["Baik.", "Oke, paham.", "Menarik."][Math.floor(Math.random() * 3)];
  switch (phase) {
    case "hardSkill":
      return `${ack} Boleh ceritakan tools atau teknologi utama yang Anda gunakan di pekerjaan ini?`;
    case "softSkill":
      return `${ack} Bagaimana cara Anda menghadapi tekanan atau deadline yang ketat?`;
    case "closing":
      return `Terima kasih, ${name}. Penjelasan Anda sudah sangat membantu proses evaluasi kami.`;
    default:
      return `${ack} Boleh ceritakan sedikit lebih detail?`;
  }
}

function normalizeQuestion(raw: string, phase: string, name: string): string {
  let extractedRaw = raw.trim();
  try {
    if (extractedRaw.startsWith("{") || extractedRaw.includes("```json")) {
      const jsonPayload = extractJsonPayload(extractedRaw);
      const parsed = JSON.parse(jsonPayload);
      const text = parsed.question || parsed.nextQuestion || parsed.message || Object.values(parsed)[0];
      if (typeof text === "string") {
        extractedRaw = text;
      }
    }
  } catch {
    // Graceful fallback to original string if JSON parsing fails
  }

  const cleaned = sanitize(extractedRaw.replace(/^"|"$/g, ""));
  if (!cleaned) return buildFallbackQuestion(phase, name);

  // Ensure single question — cut at first "?"
  const qMark = cleaned.indexOf("?");
  const single = qMark >= 0 ? cleaned.slice(0, qMark + 1) : cleaned;

  // Max 2 sentences
  const sentences = single.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];
  const limited = sentences.slice(0, 2).join(" ").trim();

  if (!limited) return buildFallbackQuestion(phase, name);
  if (limited.length > 280) {
    const cut = limited.slice(0, 280);
    const lastQ = cut.lastIndexOf("?");
    return lastQ >= 0 ? cut.slice(0, lastQ + 1) : buildFallbackQuestion(phase, name);
  }
  return limited;
}

function buildState(
  questionCount: number,
  scores: EvaluationScores,
  confidenceLevel: number,
  coverage: ReturnType<typeof createEmptyCoverage>,
  status: "active" | "completed",
): InterviewState {
  const progress = Math.min(100, Math.round((questionCount / MAX_INTERVIEW_QUESTIONS) * 100));
  return { questionCount, progress, status, currentEvaluation: scores, confidenceLevel, coverage };
}

// ─── Public API ───────────────────────────────────────────────────────────────
export async function startInterview(
  candidate: CandidateProfile,
  initialCvContext?: string,
): Promise<StartInterviewResponse> {
  const cvContext =
    initialCvContext ??
    (await retrieveCvContext(candidate.sessionId, `${candidate.position} experience`, 4, initialCvContext));

  const prompt = await startInterviewPrompt.format({
    ...candidate,
    linkedInUrl: candidate.linkedInUrl ?? "-",
    portfolioUrl: candidate.portfolioUrl ?? "-",
    cvContext,
  });

  const raw = await askOllama(`${interviewSystemPrompt}\n\n${prompt}`);
  const question = normalizeQuestion(raw, "introduction", candidate.fullName);

  return {
    status: "active",
    message: {
      id: crypto.randomUUID(),
      role: "assistant",
      content: question,
      timestamp: new Date().toISOString(),
    },
    state: buildState(1, createEmptyScores(), 0, createEmptyCoverage(), "active"),
  };
}

export async function continueInterview({
  candidate,
  history,
  latestAnswer,
  cvContext: fallbackCvContext,
}: {
  candidate: CandidateProfile;
  history: InterviewMessage[];
  latestAnswer: string;
  cvContext?: string;
}): Promise<ChatInterviewResponse> {
  const questionCount = history.filter((m) => m.role === "assistant").length;
  const answerQuality = assessAnswerQuality(latestAnswer);
  const coveredAreas = getCoveredAreas(history);

  // Reconstruct current coverage from history for phase determination
  const currentCoverage = createEmptyCoverage();
  if (coveredAreas.includes("konteks umum")) currentCoverage.introduction = true;
  if (coveredAreas.includes("hard skill / domain")) currentCoverage.hardSkillCovered = true;
  if (coveredAreas.includes("soft skill / tekanan") || coveredAreas.includes("kerja tim"))
    currentCoverage.softSkillCovered = true;
  if (coveredAreas.includes("problem solving")) currentCoverage.problemSolvingCovered = true;

  const currentPhase = determinePhase(questionCount, currentCoverage);

  const cvContext = await retrieveCvContext(
    candidate.sessionId,
    `${candidate.position} ${latestAnswer} ${candidate.skills}`,
    4,
    fallbackCvContext,
  );

  const chatHistory = history
    .slice(-12)
    .map((m) => {
      const label = m.role === "assistant" ? "INTERVIEWER" : m.role === "user" ? "KANDIDAT" : "SYSTEM";
      return `${label}: ${sanitize(m.content)}`;
    })
    .join("\n");

  const prompt = await continueInterviewPrompt.format({
    ...candidate,
    cvContext,
    latestAnswer,
    minQuestions: MIN_INTERVIEW_QUESTIONS,
    maxQuestions: MAX_INTERVIEW_QUESTIONS,
    questionCount,
    chatHistory,
    currentPhase,
    coveredAreas: coveredAreas.length ? coveredAreas.join(", ") : "belum ada",
    answerQuality,
    confidenceLevel: 50, // will be overwritten by AI response
  });

  const raw = await askOllama(`${interviewSystemPrompt}\n\n${prompt}`);

  let parsed: z.infer<typeof evaluationSchema>;
  try {
    parsed = evaluationSchema.parse(JSON.parse(extractJsonPayload(raw)));
  } catch {
    // Graceful fallback — use previous scores and ask a generic question
    return {
      status: "active",
      message: {
        id: crypto.randomUUID(),
        role: "assistant",
        content: buildFallbackQuestion(currentPhase, candidate.fullName),
        timestamp: new Date().toISOString(),
      },
      state: buildState(questionCount + 1, createEmptyScores(), 50, currentCoverage, "active"),
    };
  }

  const nextQuestion = normalizeQuestion(parsed.nextQuestion, parsed.currentPhase, candidate.fullName);

  const shouldStop =
    (parsed.shouldStop && questionCount >= MIN_INTERVIEW_QUESTIONS) ||
    questionCount >= MAX_INTERVIEW_QUESTIONS;

  const updatedCoverage = { ...currentCoverage, ...parsed.coverage };

  if (shouldStop) {
    const closingMessage: InterviewMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: nextQuestion,
      timestamp: new Date().toISOString(),
    };

    const result: InterviewResult = {
      scores: parsed.scores,
      recommendation: parsed.recommendation,
      detailedSummary: parsed.detailedSummary ?? null,
      transcript: [...history, closingMessage],
      completedAt: new Date().toISOString(),
    };

    clearMemoryVectorStore(candidate.sessionId);

    return {
      status: "completed",
      state: {
        ...buildState(questionCount, parsed.scores, parsed.confidenceLevel, updatedCoverage, "completed"),
        detailedSummary: parsed.detailedSummary ?? undefined,
        recommendation: parsed.recommendation,
      },
      result,
    };
  }

  return {
    status: "active",
    message: {
      id: crypto.randomUUID(),
      role: "assistant",
      content: nextQuestion,
      timestamp: new Date().toISOString(),
      evaluation: parsed.scores,
    },
    state: {
      ...buildState(questionCount + 1, parsed.scores, parsed.confidenceLevel, updatedCoverage, "active"),
      detailedSummary: parsed.detailedSummary ?? undefined,
      recommendation: parsed.recommendation,
    },
  };
}
