import { useState, useEffect, useCallback } from 'react';
import type { Commit, Resolution } from './types';
import { loadCommits, saveCommits, createCommit, resolveCommit, computeAccuracy, trackEvent } from './utils';
import type { AccuracyMetrics } from './types';

export function useCommitStore() {
  const [commits, setCommits] = useState<Commit[]>(() => loadCommits());

  // Persist to localStorage whenever commits change
  useEffect(() => {
    saveCommits(commits);
  }, [commits]);

  const addCommit = useCallback(
    (decision: string, prediction: string, confidence: number) => {
      const commit = createCommit(decision, prediction, confidence);
      setCommits((prev) => [commit, ...prev]);
      trackEvent('commit_created', { hash: commit.hash, confidence });
      return commit;
    },
    [],
  );

  const resolve = useCallback(
    (id: string, resolution: Resolution) => {
      setCommits((prev) => {
        const updated = resolveCommit(prev, id, resolution);
        trackEvent('prediction_resolved', { id, resolution });
        return updated;
      });
    },
    [],
  );

  const metrics: AccuracyMetrics = computeAccuracy(commits);

  return { commits, addCommit, resolve, metrics };
}
