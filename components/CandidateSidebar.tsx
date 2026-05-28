"use client";

import { BriefcaseBusiness, FileText, Gauge, Mail, Phone, UserRound, Brain, Heart } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { computeHardSkillScore, computeSoftSkillScore } from "@/lib/scoring";
import type { CandidateProfile, InterviewState } from "@/types";

export function CandidateSidebar({
  profile,
  state,
}: {
  profile: CandidateProfile;
  state: InterviewState;
}) {
  const scores = state.currentEvaluation;
  const hardScore = computeHardSkillScore(scores);
  const softScore = computeSoftSkillScore(scores);

  const coverage = state.coverage;
  const coverageItems = [
    { label: "Perkenalan", done: coverage?.introduction ?? false },
    { label: "Hard Skill", done: coverage?.hardSkillCovered ?? false },
    { label: "Soft Skill", done: coverage?.softSkillCovered ?? false },
    { label: "Problem Solving", done: coverage?.problemSolvingCovered ?? false },
  ];

  return (
    <div className="space-y-5">
      {/* Profil Kandidat */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <UserRound className="h-4 w-4 text-primary" />
            </div>
            Profil Kandidat
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="font-bold text-foreground text-base">{profile.fullName}</p>
            <p className="text-sm text-primary font-medium mt-0.5">{profile.position}</p>
          </div>

          <div className="space-y-2.5">
            {[
              { icon: Mail, value: profile.email },
              { icon: Phone, value: profile.phoneNumber },
              { icon: BriefcaseBusiness, value: `${profile.yearsOfExperience} tahun pengalaman` },
              { icon: FileText, value: profile.cvFileName },
            ].map(({ icon: Icon, value }) => (
              <div key={value} className="flex items-center gap-2.5 text-sm text-foreground-secondary">
                <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="truncate">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {profile.skills.split(",").map((skill) => (
              <Badge key={skill}>{skill.trim()}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Progres Wawancara */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Gauge className="h-4 w-4 text-primary" />
            </div>
            Progres Wawancara
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground-secondary">Progres Keseluruhan</span>
              <span className="font-bold text-foreground">{state.progress}%</span>
            </div>
            <Progress value={state.progress} />
          </div>

          {/* Coverage checklist */}
          <div className="space-y-2 pt-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">Topik Terbahas</p>
            {coverageItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm">
                <div className={`h-2 w-2 rounded-full flex-shrink-0 ${item.done ? "bg-success" : "bg-foreground-muted/30"}`} />
                <span className={item.done ? "text-foreground" : "text-foreground-muted"}>{item.label}</span>
                {item.done && <span className="ml-auto text-[10px] text-success font-semibold">✓</span>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skor Real-time */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Brain className="h-4 w-4 text-primary" />
            </div>
            Skor Sementara
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Hard skill aggregate */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground-secondary flex items-center gap-1.5">
                <Brain className="h-3.5 w-3.5 text-secondary" /> Hard Skill
              </span>
              <span className="font-bold text-foreground">{hardScore}</span>
            </div>
            <Progress value={hardScore} />
          </div>

          {/* Soft skill aggregate */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground-secondary flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-danger" /> Soft Skill
              </span>
              <span className="font-bold text-foreground">{softScore}</span>
            </div>
            <Progress value={softScore} />
          </div>

          {/* Individual scores */}
          {(
            [
              ["Teknis", scores.technicalScore],
              ["Komunikasi", scores.communicationScore],
              ["Relevansi Peran", scores.roleRelevanceScore],
              ["Kepemimpinan", scores.leadershipScore],
              ["Kepercayaan Diri", scores.confidenceScore],
            ] as [string, number][]
          ).map(([label, value]) => (
            <div key={label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-foreground-secondary">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
              <Progress value={Number(value)} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
