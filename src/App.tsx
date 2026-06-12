import { useEffect } from 'react';
import { CommitForm } from './components/CommitForm';
import type { CommitFormData } from './components/CommitForm';
import { CommitFeed } from './components/CommitFeed';
import { AccuracyScore } from './components/AccuracyScore';
import { useCommitStore } from './store';
import { trackEvent } from './utils';

export default function App() {
  const { commits, addCommit, resolve, metrics } = useCommitStore();

  useEffect(() => {
    trackEvent('page_view', { path: window.location.pathname });
  }, []);

  function handleSubmit(data: CommitFormData) {
    addCommit(data.decision, data.prediction, data.confidence);
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h1 className="text-lg font-mono font-bold text-gray-900 dark:text-white tracking-tight">
              gut<span className="text-primary-500">.</span>sh
            </h1>
          </div>
          <span className="text-xs font-mono text-gray-400 dark:text-slate-500 tracking-wide">
            track your gut
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6">
        <CommitForm onSubmit={handleSubmit} />
        <AccuracyScore metrics={metrics} />
        <CommitFeed commits={commits} onResolve={resolve} />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-slate-800 mt-8">
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-6 text-center">
          <p className="text-xs font-mono text-gray-400 dark:text-slate-600">
            gut.sh — commit your instincts. compound your conviction.
          </p>
        </div>
      </footer>
    </div>
  );
}
