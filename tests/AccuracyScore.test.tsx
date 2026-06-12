import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AccuracyScore } from '../src/components/AccuracyScore';
import type { AccuracyMetrics } from '../src/types';

const baseMetrics: AccuracyMetrics = {
  total: 0,
  resolved: 0,
  correct: 0,
  incorrect: 0,
  partial: 0,
  score: 0,
};

describe('AccuracyScore', () => {
  it('renders the accuracy score heading', () => {
    render(<AccuracyScore metrics={baseMetrics} />);
    expect(screen.getByText(/accuracy/i)).toBeInTheDocument();
  });

  it('displays 0% when commits exist but none are resolved', () => {
    const metrics: AccuracyMetrics = { ...baseMetrics, total: 3 };
    render(<AccuracyScore metrics={metrics} />);
    // Score is displayed as "0" + "%" in separate spans, check for the progress bar value
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('displays correct weighted score percentage', () => {
    const metrics: AccuracyMetrics = {
      ...baseMetrics,
      total: 5,
      resolved: 5,
      correct: 3,
      incorrect: 1,
      partial: 1,
      score: 70,
    };
    render(<AccuracyScore metrics={metrics} />);
    expect(screen.getByText('70')).toBeInTheDocument();
  });

  it('displays total commit count', () => {
    const metrics: AccuracyMetrics = { ...baseMetrics, total: 12 };
    render(<AccuracyScore metrics={metrics} />);
    // The total appears in "resolved X/12"
    expect(screen.getByText(/\/12/)).toBeInTheDocument();
  });

  it('displays resolved count', () => {
    const metrics: AccuracyMetrics = { ...baseMetrics, total: 12, resolved: 8 };
    render(<AccuracyScore metrics={metrics} />);
    // The resolved format is now "8/12" with the slash in a separate span
    expect(screen.getByText(/\/12/)).toBeInTheDocument();
  });

  it('shows correct breakdown of resolutions', () => {
    const metrics: AccuracyMetrics = {
      ...baseMetrics,
      total: 5,
      resolved: 5,
      correct: 3,
      incorrect: 1,
      partial: 1,
      score: 70,
    };
    render(<AccuracyScore metrics={metrics} />);
    // Check for specific numbers within their context
    expect(screen.getByText('3')).toBeInTheDocument(); // correct
    // For ambiguous values, check context
    const allOnes = screen.getAllByText('1');
    expect(allOnes.length).toBe(2); // partial + incorrect
  });

  it('shows a message when no commits exist', () => {
    render(<AccuracyScore metrics={baseMetrics} />);
    expect(screen.getByText(/make your first decision/i)).toBeInTheDocument();
  });

  it('has proper ARIA labels for accessibility', () => {
    render(<AccuracyScore metrics={baseMetrics} />);
    expect(screen.getByRole('region', { name: /accuracy score/i })).toBeInTheDocument();
  });
});
