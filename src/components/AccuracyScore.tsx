import type { AccuracyMetrics } from '../types';

interface AccuracyScoreProps {
  metrics: AccuracyMetrics;
}

function getScoreColor(score: number): string {
  if (score >= 70) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 40) return 'text-amber-600 dark:text-amber-400';
  return 'text-primary-500 dark:text-primary-400';
}

function getScoreLabel(score: number): string {
  if (score === 0) return 'no data';
  if (score >= 80) return 'sharp';
  if (score >= 60) return 'reliable';
  if (score >= 40) return 'calibrating';
  return 'developing';
}

export function AccuracyScore({ metrics }: AccuracyScoreProps) {
  if (metrics.total === 0) {
    return (
      <section
        role="region"
        aria-label="Accuracy score"
        className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-card border border-gray-100 dark:border-slate-700 p-5 sm:p-6 animate-fade-in"
      >
        <h2 className="text-xs font-mono font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-4">
          Accuracy
        </h2>
        <div className="text-center py-4">
          <div className="text-3xl font-mono font-bold text-gray-200 dark:text-slate-700 mb-2">—</div>
          <p className="text-sm text-gray-400 dark:text-slate-500 font-mono">
            Make your first decision to start tracking
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      role="region"
      aria-label="Accuracy score"
      className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-card border border-gray-100 dark:border-slate-700 p-5 sm:p-6 animate-fade-in"
    >
      <h2 className="text-xs font-mono font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-4">
        Accuracy
      </h2>

      {/* Score Hero */}
      <div className="flex items-baseline gap-3 mb-5">
        <span className={`text-5xl font-mono font-bold tracking-tight tabular-nums ${getScoreColor(metrics.score)}`}>
          {metrics.score}
          <span className="text-2xl">%</span>
        </span>
        <div className="flex flex-col">
          <span className="text-xs font-mono text-gray-500 dark:text-slate-400">weighted score</span>
          <span className={`text-xs font-mono font-medium ${getScoreColor(metrics.score)}`}>
            {getScoreLabel(metrics.score)}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full mb-5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            metrics.score >= 70
              ? 'bg-emerald-500'
              : metrics.score >= 40
              ? 'bg-amber-500'
              : 'bg-primary-500'
          }`}
          style={{ width: `${metrics.score}%` }}
          role="progressbar"
          aria-valuenow={metrics.score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Accuracy score"
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="py-2">
          <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{metrics.correct}</div>
          <div className="text-xs font-mono text-gray-500 dark:text-slate-400 mt-0.5">correct</div>
        </div>
        <div className="py-2 border-x border-gray-100 dark:border-slate-700">
          <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">{metrics.partial}</div>
          <div className="text-xs font-mono text-gray-500 dark:text-slate-400 mt-0.5">partial</div>
        </div>
        <div className="py-2">
          <div className="text-lg font-mono font-bold text-primary-500 dark:text-primary-400 tabular-nums">{metrics.incorrect}</div>
          <div className="text-xs font-mono text-gray-500 dark:text-slate-400 mt-0.5">incorrect</div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 flex justify-between text-xs font-mono text-gray-400 dark:text-slate-500">
        <span>resolved <span className="text-gray-600 dark:text-slate-300 font-medium">{metrics.resolved}<span className="text-gray-300 dark:text-slate-600">/{metrics.total}</span></span></span>
        <span>pending <span className="text-gray-600 dark:text-slate-300 font-medium">{metrics.total - metrics.resolved}</span></span>
      </div>
    </section>
  );
}
