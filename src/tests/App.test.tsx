import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders the page title', () => {
    render(<App />);
    expect(screen.getByText('Profile Forms')).toBeInTheDocument();
  });

  it('renders both form buttons', () => {
    render(<App />);
    expect(
      screen.getByRole('button', { name: /uncontrolled form/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /rhf form/i })
    ).toBeInTheDocument();
  });

  it('opens uncontrolled form modal on button click', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /uncontrolled form/i }));
    expect(
      screen.getByRole('heading', { name: /uncontrolled form/i })
    ).toBeInTheDocument();
  });

  it('opens RHF form modal on button click', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /rhf form/i }));
    expect(
      screen.getByRole('heading', { name: /rhf form/i })
    ).toBeInTheDocument();
  });

  it('closes modal on ESC key', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /rhf form/i }));
    expect(
      screen.getByRole('heading', { name: /rhf form/i })
    ).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(
      screen.queryByRole('heading', { name: /rhf form/i })
    ).not.toBeInTheDocument();
  });
});
