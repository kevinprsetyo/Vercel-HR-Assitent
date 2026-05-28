import { z } from "zod";

import { IT_POSITIONS, type InterviewPosition } from "@/lib/constants";

const optionalUrlField = z.preprocess(
  (value) => {
    if (typeof value !== "string") return value;
    const trimmed = value.trim();
    return trimmed.length ? trimmed : undefined;
  },
  z.string().url().optional(),
);

export const candidateSchema = z.object({
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  phoneNumber: z.string().trim().min(8),
  yearsOfExperience: z.string().trim().min(1),
  skills: z.string().trim().min(2),
  linkedInUrl: optionalUrlField,
  portfolioUrl: optionalUrlField,
  position: z.custom<InterviewPosition>((value) => IT_POSITIONS.includes(value as InterviewPosition), {
    message: "Invalid position.",
  }),
  sessionId: z.string().trim().min(3),
  cvFileName: z.string().trim().min(1),
});

export const uploadSchema = z.object({
  fullName: z.string().trim().min(2),
});

export const interviewChatSchema = z.object({
  candidate: candidateSchema,
  latestAnswer: z.string().trim().min(2),
  cvContext: z.string().optional(),
  history: z.array(
    z.object({
      id: z.string(),
      role: z.enum(["assistant", "user", "system"]),
      content: z.string(),
      timestamp: z.string(),
    }),
  ),
});
