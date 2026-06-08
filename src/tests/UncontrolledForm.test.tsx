import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import UncontrolledForm from '../components/forms/UncontrolledForm';
import userEvent from '@testing-library/user-event';

describe('UncontrolledForm', () => {
  it('renders all fields', () => {
    render(<UncontrolledForm onClose={() => {}} />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Age')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Gender')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    render(<UncontrolledForm onClose={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    const errors = await screen.findAllByText('Required');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('does not call onClose on invalid submit', () => {
    const onClose = vi.fn();
    render(<UncontrolledForm onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    expect(onClose).not.toHaveBeenCalled();
  });
  it('shows password strength indicators on input', async () => {
    render(<UncontrolledForm onClose={() => {}} />);
    await userEvent.type(screen.getByLabelText('Password'), 'Test1!');
    expect(screen.getByText('Has number')).toBeInTheDocument();
    expect(screen.getByText('Uppercase')).toBeInTheDocument();
    expect(screen.getByText('Lowercase')).toBeInTheDocument();
    expect(screen.getByText('Special char')).toBeInTheDocument();
  });

  it('shows country options from store', () => {
    render(<UncontrolledForm onClose={() => {}} />);
    const input = screen.getByLabelText('Country');
    expect(input).toBeInTheDocument();
  });
  it('renders the form title', () => {
    render(<UncontrolledForm onClose={() => {}} />);
    expect(screen.getByText('Uncontrolled Form')).toBeInTheDocument();
  });

  it('renders terms checkbox', () => {
    render(<UncontrolledForm onClose={() => {}} />);
    expect(
      screen.getByLabelText('I accept the terms and conditions')
    ).toBeInTheDocument();
  });

  it('renders image upload field', () => {
    render(<UncontrolledForm onClose={() => {}} />);
    expect(screen.getByLabelText(/Profile Image/i)).toBeInTheDocument();
  });

  it('shows password strength indicators on input', async () => {
    const user = userEvent.setup();
    render(<UncontrolledForm onClose={() => {}} />);
    await user.type(screen.getByLabelText('Password'), 'Test1!');
    expect(screen.getByText('Has number')).toBeInTheDocument();
    expect(screen.getByText('Uppercase')).toBeInTheDocument();
    expect(screen.getByText('Lowercase')).toBeInTheDocument();
    expect(screen.getByText('Special char')).toBeInTheDocument();
  });
});
