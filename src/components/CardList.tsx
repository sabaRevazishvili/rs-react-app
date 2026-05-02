import { Component } from 'react';
import Card from './Card';
import { type Song } from '../api/songs';

interface CardListProps {
  songs: Song[];
  loading: boolean;
  error: string | null;
}

export default class CardList extends Component<CardListProps> {
  render() {
    const { songs, loading, error } = this.props;

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (songs.length === 0) return <p>No results found.</p>;

    return (
      <div className="grid grid-cols-4 gap-4 p-4">
        {songs.map((song) => (
          <Card
            key={song.trackId}
            image={song.artworkUrl100}
            artistName={song.artistName}
            songName={song.trackName}
            collectionName={song.collectionName}
          />
        ))}
      </div>
    );
  }
}
