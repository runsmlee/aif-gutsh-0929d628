import { useState } from 'react';
import type { Commit, Resolution } from '../types';
import { formatTimestamp } from '../utils';
import { ResolveModal } from './ResolveModal';

interface CommitFeedProps {
  commits: Commit[];
  onResolve: (id: string, resolution: Resolution) => void;
}

function ResolutionBadge({ resolution }: { resolution: Resolution }) {
  const styles: Record<Resolution, string> = {
    correct: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800',
    incorrect: 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 ring-1 ring-primary-200 dark:ring-primary-800',
    partial: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800',
  };
  const icons: Record<Resolution, string> = {
    correct: '✓',
    incorrect: '✗',
    partial: '~',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-medium ${styles[resolution]}`}>
      {icons[resolution]} {resolution}
    </span>
  );
}

function ConfidenceDots({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`Confidence ${level}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full transition-colors ${
            i < level
              ? 'bg-primary-400 dark:bg-primary-500'
              : 'bg-gray-200 dark:bg-slate-600'
          }`}
        />
      ))}
    </span>
  );
}

export function CommitFeed({ commits, onResolve }: CommitFeedProps) {
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const resolvingCommit = commits.find((c) => c.id === resolvingId);

  if (commits.length === 0) {
    return (
      <section aria-label="Commit feed" className="w-full animate-fade-in">
        <h2 className="text-xs font-mono font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">
          Log
        </h2>
        <div className="border border-dashed border-gray-200 dark:border-slate-700 rounded-xl p-8 sm:p-10 text-center bg-white dark:bg-slate-800">
          <div className="text-3xl mb-3 opacity-30">🎯</div>
          <p className="text-sm text-gray-400 dark:text-slate-500 font-mono">
            Commit your first gut decision above
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Commit feed" className="w-full animate-fade-in">
      <h2 className="text-xs font-mono font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">
        Log
      </h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-card border border-gray-100 dark:border-slate-700 divide-y divide-gray-50 dark:divide-slate-700/50 overflow-hidden">
        {commits.map((commit, index) => (
          <article
            key={commit.id}
            className={`p-4 sm:p-5 transition-colors duration-150 hover:bg-gray-50/80 dark:hover:bg-slate-750 ${
              index === 0 ? 'animate-slide-up' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <code className="text-xs font-mono text-primary-500 dark:text-primary-400 font-semibold">#{commit.hash}</code>
                  <ConfidenceDots level={commit.confidence} />
                  {commit.resolution && <ResolutionBadge resolution={commit.resolution} />}
                </div>
                <p className="text-sm text-gray-900 dark:text-slate-100 font-mono break-words leading-relaxed">{commit.decision}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 font-mono mt-1 break-words">
                  → {commit.prediction}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <time className="text-xs font-mono text-gray-400 dark:text-slate-500 tabular-nums">
                  {formatTimestamp(commit.createdAt)}
                </time>
                {!commit.resolution && (
                  <button
                    onClick={() => setResolvingId(commit.id)}
                    className="text-xs font-mono font-medium text-primary-500 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors px-2 py-1 -mx-2 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 focus-ring"
                    aria-label={`Resolve prediction: ${commit.prediction}`}
                  >
                    resolve
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {resolvingCommit && (
        <ResolveModal
          prediction={resolvingCommit.prediction}
          onClose={() => setResolvingId(null)}
          onResolve={(resolution) => {
            onResolve(resolvingCommit.id, resolution);
            setResolvingId(null);
          }}
        />
      )}
    </section>
  );
}
