// src/hooks/useSongs.ts
import { useState } from 'react';
import { fetchSongs, type Song } from '../api/songs';

export const useSongs = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getSongs = async (term: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSongs(term);
      setSongs(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

return { songs, loading, error, getSongs, setError, setSongs };
};
