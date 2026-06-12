import type { Commit, AccuracyMetrics, Resolution } from './types';

const STORAGE_KEY = 'gutsh_commits';

/** Generate a short unique hash like a git commit (7 chars). */
export function generateHash(): string {
  const chars = '0123456789abcdef';
  let hash = '';
  for (let i = 0; i < 7; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

/** Generate a unique ID. */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Format an ISO timestamp to a compact display string. */
export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Compute weighted accuracy score from resolved commits. */
export function computeAccuracy(commits: Commit[]): AccuracyMetrics {
  const resolved = commits.filter((c) => c.resolution !== undefined);
  const correct = resolved.filter((c) => c.resolution === 'correct');
  const incorrect = resolved.filter((c) => c.resolution === 'incorrect');
  const partial = resolved.filter((c) => c.resolution === 'partial');

  if (resolved.length === 0) {
    return { total: commits.length, resolved: 0, correct: 0, incorrect: 0, partial: 0, score: 0 };
  }

  // Weighted score: correct=1, partial=0.5, incorrect=0, weighted by confidence
  let weightedCorrect = 0;
  let weightedTotal = 0;

  for (const c of resolved) {
    const weight = c.confidence;
    weightedTotal += weight;
    if (c.resolution === 'correct') {
      weightedCorrect += weight;
    } else if (c.resolution === 'partial') {
      weightedCorrect += weight * 0.5;
    }
  }

  const score = weightedTotal > 0 ? Math.round((weightedCorrect / weightedTotal) * 100) : 0;

  return {
    total: commits.length,
    resolved: resolved.length,
    correct: correct.length,
    incorrect: incorrect.length,
    partial: partial.length,
    score,
  };
}

/** Load commits from localStorage. */
export function loadCommits(): Commit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Commit[];
  } catch {
    return [];
  }
}

/** Save commits to localStorage. */
export function saveCommits(commits: Commit[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(commits));
}

/** Track an analytics event. */
export function trackEvent(event: string, props?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && window.aif?.track) {
    window.aif.track(event, props);
  }
}

/** Create a new commit object. */
export function createCommit(decision: string, prediction: string, confidence: number): Commit {
  return {
    id: generateId(),
    hash: generateHash(),
    decision,
    prediction,
    confidence,
    createdAt: new Date().toISOString(),
  };
}

/** Resolve a commit with a resolution. */
export function resolveCommit(commits: Commit[], id: string, resolution: Resolution): Commit[] {
  return commits.map((c) =>
    c.id === id ? { ...c, resolution, resolvedAt: new Date().toISOString() } : c,
  );
}
