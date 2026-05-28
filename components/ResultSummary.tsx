import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp, ThumbsDown, Minus, CheckCircle2, AlertCircle, Sparkles, BrainCircuit, MessageSquare, Target } from "lucide-react";
import type { DetailedSummary } from "@/types";

export function ResultSummary({
  detailedSummary,
  recommendation,
}: {
  detailedSummary: DetailedSummary | null;
  recommendation: string;
}) {
  const rec = recommendation.toLowerCase();
  const isPositive = rec.includes("direkomendasikan") || rec.includes("hire") || rec.includes("diterima");
  const isNegative = rec.includes("ditolak") || rec.includes("reject") || rec.includes("tidak");

  const badge = isPositive
    ? { icon: ThumbsUp, bg: "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800", text: "text-success", label: recommendation }
    : isNegative
    ? { icon: ThumbsDown, bg: "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800", text: "text-danger", label: recommendation }
    : { icon: Minus, bg: "bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800", text: "text-warning", label: recommendation };

  if (!detailedSummary) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan AI</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground-secondary">
            Wawancara belum selesai atau data ringkasan tidak tersedia.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Evaluasi Akhir</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${badge.bg}`}>
            <badge.icon className={`h-6 w-6 ${badge.text} flex-shrink-0`} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground-muted">
                Rekomendasi Keputusan
              </p>
              <p className={`text-base font-bold ${badge.text} mt-0.5`}>{badge.label}</p>
            </div>
          </div>

          <div className="rounded-xl bg-background-secondary p-4 text-sm text-foreground-secondary leading-relaxed border border-card-border">
            <span className="font-semibold text-foreground mb-1 block">Alasan Keputusan:</span>
            {detailedSummary.recommendationReasoning}
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Evaluasi Keseluruhan
              </h4>
              <p className="text-sm text-foreground-secondary leading-relaxed pl-6">{detailedSummary.overallEvaluation}</p>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-secondary" />
                Asesmen Teknis (Hard Skill)
              </h4>
              <p className="text-sm text-foreground-secondary leading-relaxed pl-6">{detailedSummary.technicalAssessment}</p>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-danger" />
                Asesmen Soft Skill
              </h4>
              <p className="text-sm text-foreground-secondary leading-relaxed pl-6">{detailedSummary.softSkillAssessment}</p>
              <p className="text-sm text-foreground-secondary leading-relaxed pl-6 mt-2">{detailedSummary.communicationAssessment}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-6">
        <Card className="border-green-100 dark:border-green-900/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-success text-base">
              <CheckCircle2 className="h-5 w-5" />
              Kekuatan Utama
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {detailedSummary.strengths.map((strength, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-success mt-1.5 flex-shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-red-100 dark:border-red-900/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-danger text-base">
              <AlertCircle className="h-5 w-5" />
              Area Perbaikan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {detailedSummary.weaknesses.map((weakness, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-danger mt-1.5 flex-shrink-0" />
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-warning" />
            Catatan HR
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground-secondary italic leading-relaxed">
            "{detailedSummary.recruiterNotes}"
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
