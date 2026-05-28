import type { EvaluationScores } from "@/types";

export function createEmptyScores(): EvaluationScores {
  return {
    technicalScore: 50,
    communicationScore: 50,
    problemSolvingScore: 50,
    leadershipScore: 50,
    confidenceScore: 50,
    roleRelevanceScore: 50,
    hardSkill: {
      domainKnowledge: 50,
      workflowProficiency: 50,
      roleCompetency: 50,
    },
    softSkill: {
      communication: 50,
      teamwork: 50,
      leadership: 50,
      adaptability: 50,
      confidence: 50,
    },
  };
}

export function createEmptyCoverage() {
  return {
    introduction: false,
    hardSkillCovered: false,
    softSkillCovered: false,
    problemSolvingCovered: false,
  };
}

/** Returns an overall 0-100 hard skill aggregate */
export function computeHardSkillScore(scores: EvaluationScores): number {
  const { domainKnowledge, workflowProficiency, roleCompetency } = scores.hardSkill;
  return Math.round((domainKnowledge + workflowProficiency + roleCompetency) / 3);
}

/** Returns an overall 0-100 soft skill aggregate */
export function computeSoftSkillScore(scores: EvaluationScores): number {
  const { communication, teamwork, leadership, adaptability, confidence } = scores.softSkill;
  return Math.round((communication + teamwork + leadership + adaptability + confidence) / 5);
}
