import { useState, useRef, useEffect } from 'react';

export interface CommitFormData {
  decision: string;
  prediction: string;
  confidence: number;
}

interface CommitFormProps {
  onSubmit: (data: CommitFormData) => void;
}

export function CommitForm({ onSubmit }: CommitFormProps) {
  const [decision, setDecision] = useState('');
  const [prediction, setPrediction] = useState('');
  const [confidence, setConfidence] = useState(3);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global hotkey: Ctrl+G focuses the decision input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!decision.trim() || !prediction.trim()) return;

    onSubmit({ decision: decision.trim(), prediction: prediction.trim(), confidence });
    setDecision('');
    setPrediction('');
    setConfidence(3);
    inputRef.current?.focus();
  }

  const isFormValid = decision.trim() && prediction.trim();

  return (
    <form onSubmit={handleSubmit} className="w-full animate-fade-in" aria-label="Commit a gut decision">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-card border border-gray-100 dark:border-slate-700 p-5 sm:p-6 space-y-4">
        <div>
          <label
            htmlFor="decision-input"
            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
          >
            Decision
          </label>
          <input
            ref={inputRef}
            id="decision-input"
            type="text"
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            placeholder="Ship without billing or wait 2 weeks"
            className="input-base"
            autoComplete="off"
            autoFocus
          />
        </div>
        <div>
          <label
            htmlFor="prediction-input"
            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5"
          >
            Prediction
          </label>
          <input
            id="prediction-input"
            type="text"
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder="No one will notice for a month"
            className="input-base"
            autoComplete="off"
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">
            Confidence
          </span>
          <div className="flex gap-2" role="group" aria-label="Confidence level">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setConfidence(level)}
                aria-label={`Confidence ${level}`}
                className={`w-11 h-11 rounded-lg text-sm font-mono font-semibold transition-all duration-200 focus-ring ${
                  confidence === level
                    ? 'bg-primary-500 text-white shadow-sm shadow-primary-500/25 scale-105'
                    : 'bg-gray-50 dark:bg-slate-700 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-600 hover:text-gray-700 dark:hover:text-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full h-11 rounded-lg font-mono font-semibold text-sm transition-all duration-200 focus-ring ${
            isFormValid
              ? 'bg-primary-500 text-white shadow-sm shadow-primary-500/25 hover:bg-primary-600 hover:shadow-md hover:shadow-primary-500/20 active:scale-[0.98]'
              : 'bg-gray-100 dark:bg-slate-700 text-gray-400 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          commit <span className={isFormValid ? 'text-primary-200' : 'text-gray-300 dark:text-slate-600'}>⏎</span>
        </button>
      </div>
      <p className="mt-2.5 text-xs text-gray-400 dark:text-slate-600 font-mono text-center">
        <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 text-[10px] font-mono border border-gray-200 dark:border-slate-700">ctrl</kbd>
        {' + '}
        <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 text-[10px] font-mono border border-gray-200 dark:border-slate-700">g</kbd>
        {' to focus'
        }
      </p>
    </form>
  );
}
