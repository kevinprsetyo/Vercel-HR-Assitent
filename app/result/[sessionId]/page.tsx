"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import { Bot, Brain, Download, Heart, RefreshCcw, User2 } from "lucide-react";

import { ResultSummary } from "@/components/ResultSummary";
import { ScoreCard } from "@/components/ScoreCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getInterviewProfile, getResult } from "@/lib/client-storage";
import { computeHardSkillScore, computeSoftSkillScore } from "@/lib/scoring";
import type { CandidateProfile, InterviewResult } from "@/types";

export default function ResultPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params);
  const router = useRouter();
  const [result, setResult] = useState<InterviewResult | null>(null);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);

  useEffect(() => {
    const storedResult = getResult(sessionId);
    const storedProfile = getInterviewProfile(sessionId);

    if (!storedResult || !storedProfile) {
      router.replace("/interview/setup");
      return;
    }

    setResult(storedResult);
    setProfile(storedProfile);
  }, [router, sessionId]);

  if (!result || !profile) return null;

  const hardScore = computeHardSkillScore(result.scores);
  const softScore = computeSoftSkillScore(result.scores);

  const exportPdf = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let yPos = 20;

    const wrap = (text: string, x: number, y: number, w: number, fs: number, color: [number, number, number], bold = false) => {
      doc.setFontSize(fs);
      doc.setTextColor(...color);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      const lines = doc.splitTextToSize(text, w);
      doc.text(lines, x, y);
      return lines.length * (fs * 0.45);
    };

    const divider = (y: number) => {
      doc.setDrawColor(210, 210, 210);
      doc.line(margin, y, pageWidth - margin, y);
      return y + 8;
    };

    // ── Header ──
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, pageWidth, 44, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Laporan Rekrutmen HireMind AI", margin, 18);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Tanggal: ${new Date(result.completedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}   |   Session: ${sessionId}`,
      margin, 30,
    );
    doc.text(`Posisi: ${profile.position}   |   Rekruter: HireMind AI`, margin, 38);

    yPos = 54;

    // ── Candidate info ──
    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Informasi Kandidat", margin, yPos);
    yPos += 7;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Nama: ${profile.fullName}`, margin, yPos);
    doc.text(`Posisi: ${profile.position}`, margin + 85, yPos);
    yPos += 5;
    doc.text(`Email: ${profile.email}`, margin, yPos);
    doc.text(`Pengalaman: ${profile.yearsOfExperience} tahun`, margin + 85, yPos);
    yPos += 8;

    // Decision badge
    const isRec = result.recommendation.includes("Direkomendasikan");
    const isRej = result.recommendation.includes("Ditolak");
    doc.setFillColor(isRec ? 220 : isRej ? 254 : 255, isRec ? 252 : isRej ? 226 : 251, isRec ? 231 : isRej ? 226 : 235);
    doc.rect(margin, yPos, 95, 9, "F");
    doc.setTextColor(isRec ? 21 : isRej ? 153 : 109, isRec ? 128 : isRej ? 27 : 40, isRec ? 61 : isRej ? 27 : 217);
    doc.setFont("helvetica", "bold");
    doc.text(`Keputusan Rekrutmen: ${result.recommendation}`, margin + 3, yPos + 6);
    yPos += 13;
    yPos = divider(yPos);

    // ── Scores overview ──
    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Skor Evaluasi", margin, yPos);
    yPos += 8;

    // Hard & soft aggregate bars
    const drawBar = (label: string, val: number, x: number, y: number, barColor: [number, number, number]) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(`${label}: ${val}/100`, x, y);
      doc.setFillColor(226, 232, 240);
      doc.rect(x, y + 2, 80, 3.5, "F");
      doc.setFillColor(...barColor);
      doc.rect(x, y + 2, (val / 100) * 80, 3.5, "F");
    };

    drawBar("Hard Skill (rata-rata)", hardScore, margin, yPos, [37, 99, 235]);
    drawBar("Soft Skill (rata-rata)", softScore, margin + 95, yPos, [239, 68, 68]);
    yPos += 10;

    const allScores = [
      ["Teknis", result.scores.technicalScore],
      ["Komunikasi", result.scores.communicationScore],
      ["Problem Solving", result.scores.problemSolvingScore],
      ["Relevansi Peran", result.scores.roleRelevanceScore],
      ["Kepemimpinan", result.scores.leadershipScore],
      ["Kepercayaan Diri", result.scores.confidenceScore],
    ] as [string, number][];

    doc.setFontSize(9);
    let sx = margin;
    allScores.forEach((s, i) => {
      if (i > 0 && i % 2 === 0) { yPos += 10; sx = margin; }
      drawBar(s[0], s[1], sx, yPos, [37, 99, 235]);
      sx += 95;
    });

    yPos += 12;
    yPos = divider(yPos);

    // ── Hard skill breakdown ──
    if (result.scores.hardSkill) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.text("Detail Hard Skill", margin, yPos);
      yPos += 7;
      const hs = result.scores.hardSkill;
      [["Penguasaan Domain/Teknis", hs.domainKnowledge], ["Workflow & Tools", hs.workflowProficiency], ["Kompetensi Peran", hs.roleCompetency]].forEach(([l, v]) => {
        drawBar(String(l), Number(v), margin, yPos, [37, 99, 235]);
        yPos += 10;
      });
      yPos += 2;
    }

    // ── Soft skill breakdown ──
    if (result.scores.softSkill) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.text("Detail Soft Skill", margin, yPos);
      yPos += 7;
      const ss = result.scores.softSkill;
      let ssx = margin;
      [["Komunikasi", ss.communication], ["Kerja Tim", ss.teamwork], ["Kepemimpinan", ss.leadership], ["Adaptabilitas", ss.adaptability], ["Kepercayaan Diri", ss.confidence]].forEach(([l, v], i) => {
        if (i > 0 && i % 2 === 0) { yPos += 10; ssx = margin; }
        drawBar(String(l), Number(v), ssx, yPos, [239, 68, 68]);
        ssx += 95;
      });
      yPos += 12;
    }

    yPos = divider(yPos);

    // ── AI Assessment ──
    if (result.detailedSummary) {
      if (yPos > 240) { doc.addPage(); yPos = 20; }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      doc.text("Asesmen Mendalam AI", margin, yPos);
      yPos += 8;

      const section = (title: string, content: string) => {
        if (!content) return;
        if (yPos > 265) { doc.addPage(); yPos = 20; }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);
        doc.text(title, margin, yPos);
        yPos += 5;
        const h = wrap(content, margin, yPos, contentWidth, 9, [71, 85, 105]);
        yPos += h + 4;
      };

      section("Alasan Keputusan", result.detailedSummary.recommendationReasoning);
      section("Evaluasi Keseluruhan", result.detailedSummary.overallEvaluation);
      section("Asesmen Teknis", result.detailedSummary.technicalAssessment);
      section("Asesmen Soft Skill", result.detailedSummary.softSkillAssessment);
      section("Catatan Recruiter", result.detailedSummary.recruiterNotes);

      if (yPos > 250) { doc.addPage(); yPos = 20; }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(21, 128, 61);
      doc.text("Kekuatan Kandidat:", margin, yPos);
      yPos += 5;
      result.detailedSummary.strengths.forEach((s) => {
        const h = wrap(`• ${s}`, margin + 4, yPos, contentWidth - 4, 9, [71, 85, 105]);
        yPos += h + 1.5;
      });
      yPos += 3;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(185, 28, 28);
      doc.text("Area Perbaikan:", margin, yPos);
      yPos += 5;
      result.detailedSummary.weaknesses.forEach((w) => {
        const h = wrap(`• ${w}`, margin + 4, yPos, contentWidth - 4, 9, [71, 85, 105]);
        yPos += h + 1.5;
      });

      yPos += 8;
      yPos = divider(yPos);
    }

    // ── Transcript ──
    doc.addPage();
    yPos = 20;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(30, 41, 59);
    doc.text("Transkrip Wawancara Penuh", margin, yPos);
    yPos += 8;

    result.transcript.forEach((msg) => {
      const isAI = msg.role === "assistant";
      if (yPos > 268) { doc.addPage(); yPos = 20; }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(isAI ? 37 : 100, isAI ? 99 : 116, isAI ? 235 : 139);
      doc.text(isAI ? "HireMind AI:" : "Kandidat:", margin, yPos);
      yPos += 4;
      const h = wrap(msg.content, margin + 4, yPos, contentWidth - 4, 9, [15, 23, 42]);
      yPos += h + 6;
    });

    doc.save(`laporan-hiremind-${profile.fullName.replace(/\s+/g, "-").toLowerCase()}-${sessionId.slice(-6)}.pdf`);
  };

  return (
    <main className="min-h-screen bg-background-secondary px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/20 px-3.5 py-1.5 mb-4">
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">Hasil Wawancara</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              {profile.fullName}
            </h1>
            <p className="mt-2 text-foreground-secondary">
              {profile.position} ·{" "}
              <span className="font-semibold text-foreground">Rekomendasi: {result.recommendation}</span>
            </p>
            <p className="mt-1 text-xs text-foreground-muted font-mono">Session: {sessionId}</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Button variant="secondary" onClick={() => router.push("/interview/setup")}>
              <RefreshCcw className="mr-2 h-4 w-4" />
              Wawancara Baru
            </Button>
            <Button onClick={exportPdf}>
              <Download className="mr-2 h-4 w-4" />
              Unduh PDF
            </Button>
          </div>
        </div>

        {/* Hard Skill & Soft Skill Aggregate */}
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="border-blue-100 dark:border-blue-900/40">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-secondary">
                <Brain className="h-5 w-5" />
                Hard Skill Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-extrabold text-foreground">{hardScore}</span>
                <span className="text-foreground-muted mb-1">/100</span>
              </div>
              <Progress value={hardScore} />
              <div className="space-y-2 pt-1">
                {[
                  ["Penguasaan Domain", result.scores.hardSkill.domainKnowledge],
                  ["Workflow & Tools", result.scores.hardSkill.workflowProficiency],
                  ["Kompetensi Peran", result.scores.hardSkill.roleCompetency],
                ].map(([label, val]) => (
                  <div key={String(label)} className="flex items-center justify-between text-sm">
                    <span className="text-foreground-secondary">{label}</span>
                    <span className="font-semibold text-foreground">{val}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-100 dark:border-red-900/40">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-danger">
                <Heart className="h-5 w-5" />
                Soft Skill Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-extrabold text-foreground">{softScore}</span>
                <span className="text-foreground-muted mb-1">/100</span>
              </div>
              <Progress value={softScore} />
              <div className="space-y-2 pt-1">
                {[
                  ["Komunikasi", result.scores.softSkill.communication],
                  ["Kerja Tim", result.scores.softSkill.teamwork],
                  ["Kepemimpinan", result.scores.softSkill.leadership],
                  ["Adaptabilitas", result.scores.softSkill.adaptability],
                  ["Kepercayaan Diri", result.scores.softSkill.confidence],
                ].map(([label, val]) => (
                  <div key={String(label)} className="flex items-center justify-between text-sm">
                    <span className="text-foreground-secondary">{label}</span>
                    <span className="font-semibold text-foreground">{val}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Individual Score Cards */}
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
          <ScoreCard title="Teknis" value={result.scores.technicalScore} />
          <ScoreCard title="Komunikasi" value={result.scores.communicationScore} />
          <ScoreCard title="Problem Solving" value={result.scores.problemSolvingScore} />
          <ScoreCard title="Relevansi Peran" value={result.scores.roleRelevanceScore} />
          <ScoreCard title="Kepemimpinan" value={result.scores.leadershipScore} />
          <ScoreCard title="Kepercayaan Diri" value={result.scores.confidenceScore} />
        </div>

        {/* Summary + Transcript */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <ResultSummary
            detailedSummary={result.detailedSummary}
            recommendation={result.recommendation}
          />

          <Card>
            <CardHeader>
              <CardTitle>Transkrip Wawancara</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[700px] overflow-y-auto pr-2">
              {result.transcript.map((message) => {
                const isAssistant = message.role === "assistant";
                return (
                  <div
                    key={message.id}
                    className={`rounded-xl border p-4 ${
                      isAssistant
                        ? "border-card-border bg-background-secondary"
                        : "border-blue-100 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`flex h-6 w-6 items-center justify-center rounded-lg ${isAssistant ? "bg-primary" : "bg-background-tertiary border border-card-border"}`}>
                        {isAssistant ? <Bot className="h-3.5 w-3.5 text-white" /> : <User2 className="h-3.5 w-3.5 text-foreground-secondary" />}
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-foreground-muted">
                        {isAssistant ? "HireMind AI" : "Kandidat"}
                      </p>
                      <p className="ml-auto text-[10px] text-foreground-muted">
                        {new Date(message.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{message.content}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
