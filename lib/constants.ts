// ─── All supported interview positions ────────────────────────────────────────

export const TECH_POSITIONS = [
  // Software Engineering
  "Frontend Developer",
  "Backend Developer",
  "Fullstack Developer",
  "Mobile Developer",
  // Infrastructure / Data
  "DevOps Engineer",
  "Cloud Engineer",
  "Data Scientist",
  "Data Analyst",
  // AI / ML
  "AI Engineer",
  "Machine Learning Engineer",
  // Quality / Security / Design
  "QA Engineer",
  "Cyber Security Analyst",
  "UI/UX Designer",
] as const;

export const NON_TECH_POSITIONS = [
  // HR & Recruitment
  "HR Staff",
  "HR Manager",
  "Recruiter",
  "Talent Acquisition",
  // Business & Management
  "Project Manager",
  "Business Analyst",
  "Operations Manager",
  // Marketing
  "Digital Marketing",
  "Social Media Specialist",
  "Content Creator",
  "SEO Specialist",
  // Finance
  "Finance Staff",
  "Accountant",
  "Financial Analyst",
  // Sales
  "Sales Executive",
  "Account Manager",
  "Customer Success",
  // Administration
  "Admin Staff",
  "Customer Service",
  "Secretary",
  // Creative
  "Graphic Designer",
  "Video Editor",
] as const;

export const IT_POSITIONS = [
  ...TECH_POSITIONS,
  ...NON_TECH_POSITIONS,
] as const;

export type InterviewPosition = (typeof IT_POSITIONS)[number];

// ─── Interview limits ─────────────────────────────────────────────────────────
/** Minimum number of AI questions before auto-stop is considered */
export const MIN_INTERVIEW_QUESTIONS = 5;
/** Hard ceiling — interview always ends by this many questions */
export const MAX_INTERVIEW_QUESTIONS = 12;

export const MAX_UPLOAD_SIZE_BYTES = 20 * 1024 * 1024;

// ─── Position type classification ────────────────────────────────────────────
const TECH_SET = new Set<string>(TECH_POSITIONS);
export function isTechPosition(position: string): boolean {
  return TECH_SET.has(position);
}
