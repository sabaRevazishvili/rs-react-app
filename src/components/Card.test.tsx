import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../components/Card';

const defaultProps = {
  image: 'https://example.com/image.jpg',
  artistName: 'Kendrick Lamar',
  songName: 'HUMBLE.',
  collectionName: 'DAMN.',
};

describe('Card', () => {
  it('renders song name', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('HUMBLE.')).toBeInTheDocument();
  });

  it('renders artist name', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('Kendrick Lamar')).toBeInTheDocument();
  });

  it('renders collection name', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('DAMN.')).toBeInTheDocument();
  });

  it('renders image with correct src and alt', () => {
    render(<Card {...defaultProps} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', 'https://example.com/image.jpg');
    expect(img).toHaveAttribute('alt', 'Kendrick Lamar');
  });

  it('renders with empty strings without crashing', () => {
    render(<Card image="" artistName="" songName="" collectionName="" />);
    // should not throw
  });
});
