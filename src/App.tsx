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
      <main className="max-w-lg mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-6">
        <h1 className="text-sm font-mono font-bold text-gray-900 dark:text-white tracking-tight">
          gut<span className="text-primary-500">.</span>sh
        </h1>
        <CommitForm onSubmit={handleSubmit} />
        <AccuracyScore metrics={metrics} />
        <CommitFeed commits={commits} onResolve={resolve} />
      </main>
    </div>
  );
}
