import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock the fetchSongs API module
vi.mock('./api/songs.ts', () => ({
  fetchSongs: vi.fn(),
}));

import { fetchSongs } from './api/songs';
const mockFetchSongs = vi.mocked(fetchSongs);

const mockSongs = [
  {
    trackId: 1,
    trackName: 'HUMBLE.',
    artistName: 'Kendrick Lamar',
    collectionName: 'DAMN.',
    artworkUrl100: 'https://example.com/1.jpg',
    primaryGenreName: 'Hip-Hop',
    previewUrl: 'https://example.com/p1.mp3',
    releaseDate: '2017-04-14T07:00:00Z',
    trackTimeMillis: 177000,
  },
  {
    trackId: 2,
    trackName: 'DNA.',
    artistName: 'Kendrick Lamar',
    collectionName: 'DAMN.',
    artworkUrl100: 'https://example.com/2.jpg',
    primaryGenreName: 'Hip-Hop',
    previewUrl: 'https://example.com/p2.mp3',
    releaseDate: '2017-04-14T07:00:00Z',
    trackTimeMillis: 185000,
  },
];

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the app heading', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /music search app/i })
    ).toBeInTheDocument();
  });

  it('calls fetchSongs on mount with default term "rap" when localStorage is empty', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => {
      expect(mockFetchSongs).toHaveBeenCalledWith('rap');
    });
  });

  it('calls fetchSongs on mount with saved query from localStorage', async () => {
    localStorage.setItem('searchQuery', 'eminem');
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => {
      expect(mockFetchSongs).toHaveBeenCalledWith('eminem');
    });
  });

  it('populates search input with saved localStorage query', async () => {
    localStorage.setItem('searchQuery', 'drake');
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    expect(screen.getByRole('textbox')).toHaveValue('drake');
  });

  it('shows song cards after successful fetch', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('HUMBLE.')).toBeInTheDocument();
      expect(screen.getByText('DNA.')).toBeInTheDocument();
    });
  });

  it('shows loading spinner while fetching', async () => {
    // never resolves during this check
    mockFetchSongs.mockReturnValue(new Promise(() => {}));
    const { container } = render(<App />);
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('shows error message when fetchSongs rejects', async () => {
    mockFetchSongs.mockRejectedValue(new Error('Network failure'));
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('Network failure')).toBeInTheDocument();
    });
  });

  it('saves search query to localStorage when user searches', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => expect(mockFetchSongs).toHaveBeenCalled());

    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, 'kanye');
    await userEvent.click(screen.getByRole('button', { name: /search/i }));

    expect(localStorage.getItem('searchQuery')).toBe('kanye');
  });

  it('calls fetchSongs with new query when user searches', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => expect(mockFetchSongs).toHaveBeenCalledWith('rap'));

    mockFetchSongs.mockClear();
    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, 'travis scott');
    await userEvent.click(screen.getByRole('button', { name: /search/i }));

    await waitFor(() => {
      expect(mockFetchSongs).toHaveBeenCalledWith('travis scott');
    });
  });

  it('does not call fetchSongs again if search query has not changed', async () => {
    localStorage.setItem('searchQuery', 'rap');
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    await waitFor(() => expect(mockFetchSongs).toHaveBeenCalledTimes(1));

    // Search same term
    await userEvent.click(screen.getByRole('button', { name: /search/i }));

    // still only called once
    expect(mockFetchSongs).toHaveBeenCalledTimes(1);
  });

  it('re-fetches songs when Try Again is clicked after error', async () => {
    mockFetchSongs.mockRejectedValueOnce(new Error('Oops'));
    render(<App />);
    await waitFor(() => screen.getByText('Oops'));

    mockFetchSongs.mockResolvedValue(mockSongs);
    await userEvent.click(screen.getByRole('button', { name: /try again/i }));

    await waitFor(() => {
      expect(screen.getByText('HUMBLE.')).toBeInTheDocument();
    });
  });

  it('shows empty state when fetchSongs returns empty array', async () => {
    mockFetchSongs.mockResolvedValue([]);
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/no songs found/i)).toBeInTheDocument();
    });
  });

  it('renders the Test Error button', async () => {
    mockFetchSongs.mockResolvedValue(mockSongs);
    render(<App />);
    expect(
      screen.getByRole('button', { name: /test error/i })
    ).toBeInTheDocument();
  });
});
