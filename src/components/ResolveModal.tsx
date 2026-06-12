import type { Resolution } from '../types';

interface ResolveModalProps {
  onResolve: (resolution: Resolution) => void;
  onClose: () => void;
  prediction: string;
}

export function ResolveModal({ onResolve, onClose, prediction }: ResolveModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resolve prediction"
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-xl shadow-modal max-w-sm w-full p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xs font-mono font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">
          Resolve Prediction
        </h3>
        <p className="text-sm text-gray-700 dark:text-slate-200 font-mono mb-5 break-words leading-relaxed bg-gray-50 dark:bg-slate-700/50 rounded-lg p-3">
          {prediction}
        </p>
        <div className="space-y-2">
          <button
            onClick={() => onResolve('correct')}
            className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-mono text-sm font-medium rounded-lg transition-all duration-200 focus-ring shadow-sm shadow-emerald-600/20"
          >
            ✓ correct
          </button>
          <button
            onClick={() => onResolve('partial')}
            className="w-full h-11 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-mono text-sm font-medium rounded-lg transition-all duration-200 focus-ring shadow-sm shadow-amber-500/20"
          >
            ~ partial
          </button>
          <button
            onClick={() => onResolve('incorrect')}
            className="w-full h-11 bg-primary-500 hover:bg-primary-600 active:scale-[0.98] text-white font-mono text-sm font-medium rounded-lg transition-all duration-200 focus-ring shadow-sm shadow-primary-500/20"
          >
            ✗ incorrect
          </button>
          <button
            onClick={onClose}
            className="w-full h-11 bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-slate-300 font-mono text-sm font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-all duration-200 focus-ring mt-1"
          >
            cancel
          </button>
        </div>
      </div>
    </div>
  );
}
