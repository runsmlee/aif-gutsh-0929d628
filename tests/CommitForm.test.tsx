import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CommitForm } from '../src/components/CommitForm';

describe('CommitForm', () => {
  let mockOnSubmit: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockOnSubmit = vi.fn();
  });

  it('renders the decision input field', () => {
    render(<CommitForm onSubmit={mockOnSubmit} />);
    const input = screen.getByPlaceholderText(/what did you decide/i);
    expect(input).toBeInTheDocument();
  });

  it('renders the prediction input field', () => {
    render(<CommitForm onSubmit={mockOnSubmit} />);
    const input = screen.getByPlaceholderText(/what do you predict/i);
    expect(input).toBeInTheDocument();
  });

  it('renders confidence selector with 5 levels', () => {
    render(<CommitForm onSubmit={mockOnSubmit} />);
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByLabelText(`Confidence ${i}`)).toBeInTheDocument();
    }
  });

  it('renders commit button', () => {
    render(<CommitForm onSubmit={mockOnSubmit} />);
    expect(screen.getByRole('button', { name: /commit/i })).toBeInTheDocument();
  });

  it('calls onSubmit with decision, prediction, and confidence when form is submitted', async () => {
    const user = userEvent.setup();
    render(<CommitForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByPlaceholderText(/what did you decide/i), 'Hire the senior engineer');
    await user.type(screen.getByPlaceholderText(/what do you predict/i), 'They will ship within 2 weeks');
    await user.click(screen.getByLabelText('Confidence 4'));
    await user.click(screen.getByRole('button', { name: /commit/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      decision: 'Hire the senior engineer',
      prediction: 'They will ship within 2 weeks',
      confidence: 4,
    });
  });

  it('clears form after successful submission', async () => {
    const user = userEvent.setup();
    render(<CommitForm onSubmit={mockOnSubmit} />);

    const decisionInput = screen.getByPlaceholderText(/what did you decide/i);
    const predictionInput = screen.getByPlaceholderText(/what do you predict/i);

    await user.type(decisionInput, 'Pivot to B2B');
    await user.type(predictionInput, 'Revenue will double');
    await user.click(screen.getByLabelText('Confidence 3'));
    await user.click(screen.getByRole('button', { name: /commit/i }));

    expect(decisionInput).toHaveValue('');
    expect(predictionInput).toHaveValue('');
  });

  it('does not submit when decision is empty', async () => {
    const user = userEvent.setup();
    render(<CommitForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByPlaceholderText(/what do you predict/i), 'Revenue will grow');
    await user.click(screen.getByRole('button', { name: /commit/i }));

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('does not submit when prediction is empty', async () => {
    const user = userEvent.setup();
    render(<CommitForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByPlaceholderText(/what did you decide/i), 'Raise prices');
    await user.click(screen.getByRole('button', { name: /commit/i }));

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('defaults confidence to 3 when not explicitly selected', async () => {
    const user = userEvent.setup();
    render(<CommitForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByPlaceholderText(/what did you decide/i), 'Launch feature');
    await user.type(screen.getByPlaceholderText(/what do you predict/i), 'Users will love it');
    await user.click(screen.getByRole('button', { name: /commit/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ confidence: 3 }),
    );
  });

  it('has accessible labels for all inputs', () => {
    render(<CommitForm onSubmit={mockOnSubmit} />);
    expect(screen.getByLabelText(/^decision$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^prediction$/i)).toBeInTheDocument();
  });
});
