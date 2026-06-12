export type Resolution = 'correct' | 'incorrect' | 'partial';

export interface Commit {
  id: string;
  hash: string;
  decision: string;
  prediction: string;
  confidence: number; // 1-5
  createdAt: string; // ISO timestamp
  resolution?: Resolution;
  resolvedAt?: string; // ISO timestamp
}

export interface AccuracyMetrics {
  total: number;
  resolved: number;
  correct: number;
  incorrect: number;
  partial: number;
  score: number; // 0-100 weighted accuracy
}
