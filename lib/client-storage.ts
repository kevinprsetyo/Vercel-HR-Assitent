"use client";

import type { CandidateProfile, InterviewMessage, InterviewResult, InterviewState } from "@/types";

// ─── Key helpers ──────────────────────────────────────────────────────────────
// Every key is namespaced by sessionId to guarantee full isolation between
// candidates even when multiple tabs / browser windows are open simultaneously.
function keys(sessionId: string) {
  return {
    profile: `hiremind-profile-${sessionId}`,
    cvContext: `hiremind-cv-${sessionId}`,
    chat: `hiremind-chat-${sessionId}`,
    state: `hiremind-state-${sessionId}`,
    result: `hiremind-result-${sessionId}`,
  };
}

// ─── Session write ────────────────────────────────────────────────────────────
export function saveInterviewSession(params: {
  profile: CandidateProfile;
  cvContext: string;
}) {
  const k = keys(params.profile.sessionId);
  sessionStorage.setItem(k.profile, JSON.stringify(params.profile));
  sessionStorage.setItem(k.cvContext, params.cvContext);
}

// ─── Profile ──────────────────────────────────────────────────────────────────
export function getInterviewProfile(sessionId: string) {
  const raw = sessionStorage.getItem(keys(sessionId).profile);
  return raw ? (JSON.parse(raw) as CandidateProfile) : null;
}

// ─── CV context ───────────────────────────────────────────────────────────────
export function getCvContext(sessionId: string) {
  return sessionStorage.getItem(keys(sessionId).cvContext) ?? "";
}

// ─── Chat session ─────────────────────────────────────────────────────────────
export function saveChatSession(
  sessionId: string,
  messages: InterviewMessage[],
  state: InterviewState,
) {
  const k = keys(sessionId);
  sessionStorage.setItem(k.chat, JSON.stringify(messages));
  sessionStorage.setItem(k.state, JSON.stringify(state));
}

export function getChatSession(sessionId: string) {
  const k = keys(sessionId);
  const messages = sessionStorage.getItem(k.chat);
  const state = sessionStorage.getItem(k.state);
  return {
    messages: messages ? (JSON.parse(messages) as InterviewMessage[]) : [],
    state: state ? (JSON.parse(state) as InterviewState) : null,
  };
}

// ─── Result ───────────────────────────────────────────────────────────────────
export function saveResult(sessionId: string, result: InterviewResult) {
  sessionStorage.setItem(keys(sessionId).result, JSON.stringify(result));
}

export function getResult(sessionId: string) {
  const raw = sessionStorage.getItem(keys(sessionId).result);
  return raw ? (JSON.parse(raw) as InterviewResult) : null;
}

// ─── Cleanup ──────────────────────────────────────────────────────────────────
/** Remove all sessionStorage entries for a given session. */
export function clearSession(sessionId: string) {
  const k = keys(sessionId);
  Object.values(k).forEach((key) => sessionStorage.removeItem(key));
}
