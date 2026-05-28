import type { InterviewPosition } from "@/lib/constants";

export interface CandidateProfile {
  fullName: string;
  email: string;
  phoneNumber: string;
  yearsOfExperience: string;
  skills: string;
  linkedInUrl?: string;
  portfolioUrl?: string;
  position: InterviewPosition;
  cvFileName: string;
  sessionId: string;
}

export interface CandidateSetupPayload extends Omit<CandidateProfile, "sessionId" | "cvFileName"> {
  cvContext: string;
}

export interface InterviewMessage {
  id: string;
  role: "assistant" | "user" | "system";
  content: string;
  timestamp: string;
  evaluation?: Partial<EvaluationScores>;
}

// ─── Scoring ──────────────────────────────────────────────────────────────────

export interface HardSkillScores {
  /** Domain / technical knowledge relevant to the applied role */
  domainKnowledge: number;
  /** Workflow & tooling proficiency */
  workflowProficiency: number;
  /** Role-specific competency */
  roleCompetency: number;
}

export interface SoftSkillScores {
  /** Clarity, structure, and confidence in speech */
  communication: number;
  /** Teamwork, collaboration evidence */
  teamwork: number;
  /** Leadership / ownership indicators */
  leadership: number;
  /** Handling pressure, change, ambiguity */
  adaptability: number;
  /** Self-assurance and conviction */
  confidence: number;
}

export interface EvaluationScores {
  // Aggregates (0-100 each)
  technicalScore: number;       // maps to hardSkill.domainKnowledge + workflowProficiency
  communicationScore: number;   // maps to softSkill.communication
  problemSolvingScore: number;  // cross-cutting
  leadershipScore: number;      // maps to softSkill.leadership
  confidenceScore: number;      // maps to softSkill.confidence
  roleRelevanceScore: number;   // overall fit for the position

  // Detailed breakdowns
  hardSkill: HardSkillScores;
  softSkill: SoftSkillScores;
}

// ─── Interview state ──────────────────────────────────────────────────────────

/** Which structured sections have been covered in the interview */
export interface InterviewCoverage {
  introduction: boolean;
  hardSkillCovered: boolean;
  softSkillCovered: boolean;
  problemSolvingCovered: boolean;
}

export interface DetailedSummary {
  overallEvaluation: string;
  positionRelevance: string;
  technicalAssessment: string;
  softSkillAssessment: string;
  communicationAssessment: string;
  problemSolvingAssessment: string;
  strengths: string[];
  weaknesses: string[];
  recruiterNotes: string;
  recommendationReasoning: string;
}

export interface InterviewResult {
  scores: EvaluationScores;
  recommendation: "Direkomendasikan" | "Dipertimbangkan" | "Ditolak";
  detailedSummary: DetailedSummary | null;
  transcript: InterviewMessage[];
  completedAt: string;
}

export interface InterviewState {
  questionCount: number;
  progress: number;
  status: "active" | "completed";
  currentEvaluation: EvaluationScores;
  confidenceLevel: number;
  coverage: InterviewCoverage;
  detailedSummary?: DetailedSummary;
  recommendation?: InterviewResult["recommendation"];
}

// ─── API shapes ───────────────────────────────────────────────────────────────

export interface UploadResponse {
  extractedText: string;
  chunksStored: number;
  sessionId: string;
  fileName: string;
}

export interface StartInterviewResponse {
  status: "active";
  message: InterviewMessage;
  state: InterviewState;
}

export interface ChatInterviewResponse {
  status: "active" | "completed";
  message?: InterviewMessage;
  state: InterviewState;
  result?: InterviewResult;
}
