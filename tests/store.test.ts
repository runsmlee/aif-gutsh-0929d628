import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCommitStore } from '../src/store';
import type { Commit } from '../src/types';
import { computeAccuracy } from '../src/utils';

describe('useCommitStore', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes with empty commits', () => {
    const { result } = renderHook(() => useCommitStore());
    expect(result.current.commits).toEqual([]);
  });

  it('adds a commit with correct fields', () => {
    const { result } = renderHook(() => useCommitStore());

    act(() => {
      result.current.addCommit('Hire the CTO', 'Will ship MVP in 2 weeks', 4);
    });

    const commits = result.current.commits;
    expect(commits).toHaveLength(1);
    expect(commits[0].decision).toBe('Hire the CTO');
    expect(commits[0].prediction).toBe('Will ship MVP in 2 weeks');
    expect(commits[0].confidence).toBe(4);
    expect(commits[0].hash).toBeDefined();
    expect(commits[0].hash).toHaveLength(7);
    expect(commits[0].id).toBeDefined();
    expect(commits[0].createdAt).toBeDefined();
    expect(commits[0].resolution).toBeUndefined();
  });

  it('persists commits to localStorage', () => {
    const { result } = renderHook(() => useCommitStore());

    act(() => {
      result.current.addCommit('Pivot to B2B', 'Revenue will double', 5);
    });

    const stored = JSON.parse(localStorage.getItem('gutsh_commits') || '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].decision).toBe('Pivot to B2B');
  });

  it('resolves a commit', () => {
    const { result } = renderHook(() => useCommitStore());

    act(() => {
      result.current.addCommit('Launch feature X', 'Users will adopt it', 3);
    });

    const commitId = result.current.commits[0].id;

    act(() => {
      result.current.resolve(commitId, 'correct');
    });

    expect(result.current.commits[0].resolution).toBe('correct');
    expect(result.current.commits[0].resolvedAt).toBeDefined();
  });

  it('loads commits from localStorage on initialization', () => {
    const existingCommit: Commit = {
      id: 'existing-1',
      hash: 'abc1234',
      decision: 'Test decision',
      prediction: 'Test prediction',
      confidence: 3,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('gutsh_commits', JSON.stringify([existingCommit]));

    const { result } = renderHook(() => useCommitStore());
    expect(result.current.commits).toHaveLength(1);
    expect(result.current.commits[0].decision).toBe('Test decision');
  });

  it('computes metrics correctly', () => {
    const { result } = renderHook(() => useCommitStore());

    act(() => {
      result.current.addCommit('Decision 1', 'Prediction 1', 5);
    });

    act(() => {
      result.current.addCommit('Decision 2', 'Prediction 2', 3);
    });

    expect(result.current.metrics.total).toBe(2);
    expect(result.current.metrics.resolved).toBe(0);
    expect(result.current.metrics.score).toBe(0);

    // Resolve first as correct
    act(() => {
      result.current.resolve(result.current.commits[1].id, 'correct');
    });

    // Resolve second as incorrect
    act(() => {
      result.current.resolve(result.current.commits[0].id, 'incorrect');
    });

    // Score: correct(5 weight) / total weight(5+3) = 5/8 = 62.5% → 63%
    expect(result.current.metrics.resolved).toBe(2);
    expect(result.current.metrics.correct).toBe(1);
    expect(result.current.metrics.incorrect).toBe(1);
    expect(result.current.metrics.score).toBe(63);
  });
});

describe('computeAccuracy', () => {
  it('returns zero metrics for empty commits', () => {
    const metrics = computeAccuracy([]);
    expect(metrics).toEqual({
      total: 0,
      resolved: 0,
      correct: 0,
      incorrect: 0,
      partial: 0,
      score: 0,
    });
  });

  it('returns zero score when no commits are resolved', () => {
    const commits: Commit[] = [
      {
        id: '1',
        hash: 'aaaaaaa',
        decision: 'D1',
        prediction: 'P1',
        confidence: 5,
        createdAt: new Date().toISOString(),
      },
    ];
    const metrics = computeAccuracy(commits);
    expect(metrics.total).toBe(1);
    expect(metrics.resolved).toBe(0);
    expect(metrics.score).toBe(0);
  });

  it('computes 100% when all correct with same confidence', () => {
    const commits: Commit[] = [
      {
        id: '1',
        hash: 'aaaaaaa',
        decision: 'D1',
        prediction: 'P1',
        confidence: 3,
        createdAt: new Date().toISOString(),
        resolution: 'correct',
        resolvedAt: new Date().toISOString(),
      },
    ];
    const metrics = computeAccuracy(commits);
    expect(metrics.score).toBe(100);
  });

  it('weights score by confidence level', () => {
    // High confidence correct + low confidence incorrect
    const commits: Commit[] = [
      {
        id: '1',
        hash: 'aaaaaaa',
        decision: 'D1',
        prediction: 'P1',
        confidence: 5,
        createdAt: new Date().toISOString(),
        resolution: 'correct',
        resolvedAt: new Date().toISOString(),
      },
      {
        id: '2',
        hash: 'bbbbbbb',
        decision: 'D2',
        prediction: 'P2',
        confidence: 1,
        createdAt: new Date().toISOString(),
        resolution: 'incorrect',
        resolvedAt: new Date().toISOString(),
      },
    ];
    // Score = 5 / (5+1) = 83%
    const metrics = computeAccuracy(commits);
    expect(metrics.score).toBe(83);
  });

  it('counts partial as 0.5 weight', () => {
    const commits: Commit[] = [
      {
        id: '1',
        hash: 'aaaaaaa',
        decision: 'D1',
        prediction: 'P1',
        confidence: 4,
        createdAt: new Date().toISOString(),
        resolution: 'partial',
        resolvedAt: new Date().toISOString(),
      },
    ];
    // Score = 4 * 0.5 / 4 = 50%
    const metrics = computeAccuracy(commits);
    expect(metrics.score).toBe(50);
  });
});
