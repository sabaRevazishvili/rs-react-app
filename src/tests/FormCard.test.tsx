import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FormCard from '../components/FormCard';

const base: Parameters<typeof FormCard>[0]['submission'] = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  age: 25,
  gender: 'male',
  country: 'Georgia',
  password: 'secret',
  terms: true,
  imageBase64: '',
  isNew: false,
};

describe('FormCard', () => {
  it('renders submission data', () => {
    render(<FormCard submission={base} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Georgia')).toBeInTheDocument();
  });

  it('renders image when imageBase64 is provided', () => {
    render(
      <FormCard
        submission={{ ...base, imageBase64: 'data:image/png;base64,abc' }}
      />
    );
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('does not render image when imageBase64 is empty', () => {
    render(<FormCard submission={base} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
