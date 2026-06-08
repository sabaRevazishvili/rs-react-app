import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RHFForm from '../components/forms/RHFForm';

describe('RHFForm', () => {
  it('renders all fields and submit is disabled initially', () => {
    render(<RHFForm onClose={() => {}} />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Age')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Gender')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();
  });

  it('shows password strength indicators', async () => {
    const user = userEvent.setup();
    render(<RHFForm onClose={() => {}} />);
    await user.type(screen.getByLabelText('Password'), 'Test1!');
    expect(screen.getByText('Has number')).toBeInTheDocument();
    expect(screen.getByText('Uppercase')).toBeInTheDocument();
    expect(screen.getByText('Lowercase')).toBeInTheDocument();
    expect(screen.getByText('Special char')).toBeInTheDocument();
  });

  it('shows error when passwords do not match', async () => {
    const user = userEvent.setup();
    render(<RHFForm onClose={() => {}} />);
    await user.type(screen.getByLabelText('Confirm Password'), 'anything');
    await user.clear(screen.getByLabelText('Confirm Password'));
    await user.tab();
    await waitFor(() =>
      expect(screen.getByText('Required')).toBeInTheDocument()
    );
  });

  it('shows error for invalid email', async () => {
    const user = userEvent.setup();
    render(<RHFForm onClose={() => {}} />);
    await user.type(screen.getByLabelText('Email'), 'notanemail');
    await user.tab();
    await waitFor(() =>
      expect(screen.getByText('Invalid email')).toBeInTheDocument()
    );
  });

  it('shows error for name not starting with uppercase', async () => {
    const user = userEvent.setup();
    render(<RHFForm onClose={() => {}} />);
    await user.type(screen.getByLabelText('Name'), 'john');
    await user.tab();
    await waitFor(() =>
      expect(
        screen.getByText('First letter must be uppercase')
      ).toBeInTheDocument()
    );
  });
  it('renders the form title', () => {
    render(<RHFForm onClose={() => {}} />);
    expect(screen.getByText('RHF Form')).toBeInTheDocument();
  });

  it('renders terms checkbox', () => {
    render(<RHFForm onClose={() => {}} />);
    expect(
      screen.getByLabelText('I accept the terms and conditions')
    ).toBeInTheDocument();
  });

  it('renders image upload field', () => {
    render(<RHFForm onClose={() => {}} />);
    expect(screen.getByLabelText(/Profile Image/i)).toBeInTheDocument();
  });

  it('renders country datalist', () => {
    render(<RHFForm onClose={() => {}} />);
    expect(document.getElementById('rhf-countries-list')).toBeInTheDocument();
  });
});
