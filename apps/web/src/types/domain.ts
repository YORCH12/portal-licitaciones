// Borrador de la Fase 1. Se reemplaza por tipos generados desde OpenAPI.
export type Role = "visitor" | "subscriber" | "admin";
export type SubscriptionStatus = "active" | "past_due" | "canceled" | "none";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}
export interface Plan {
  id: string;
  name: string;
  interval: "month" | "year";
  priceCents: number;
  currency: string;
  aiAnalysisLimit: number;
}
export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  currentPeriodEnd: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  coverUrl: string;
  published: boolean;
  lessonCount: number;
  totalMinutes: number;
}
export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  order: number;
  durationMin: number;
  published: boolean;
  resourceIds: string[];
}

export type ResourceKind = "pdf" | "xlsx" | "bases" | "other";
export interface Resource {
  id: string;
  title: string;
  kind: ResourceKind;
  sizeKb: number;
  courseId?: string;
  createdAt: string;
}

export type JobStatus = "queued" | "processing" | "done" | "failed";
export interface AnalysisJob {
  id: string;
  fileName: string;
  status: JobStatus;
  createdAt: string;
}
export type Severity = "high" | "medium" | "low";
export interface RiskFinding {
  id: string;
  severity: Severity;
  clause: string;
  page: number;
  summary: string;
  recommendation: string;
}
export interface AnalysisResult {
  jobId: string;
  summary: string;
  findings: RiskFinding[];
  clarificationQuestions: string[];
}

export type ViewStatus = "loading" | "empty" | "error" | "ready";
export type PreviewState =
  "visitor" | "subscriber_active" | "subscriber_past_due" | "admin";

export interface LessonProgress {
  completedLessonIds: string[];
  lastLessonId: string | null;
  lastPositionMin: number;
}
