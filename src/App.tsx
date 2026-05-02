import { Component } from 'react';
import ErrorBoundary from './components/ErrorBoundry';
import Search from './components/Search';
import CardList from './components/CardList';
import { fetchSongs, type Song } from './api/songs';

interface AppState {
  songs: Song[];
  loading: boolean;
  error: string | null;
  query: string;
}

export default class App extends Component<object, AppState> {
  constructor(props: object) {
    super(props);
    const savedQuery = localStorage.getItem('searchQuery') ?? '';

    this.state = {
      songs: [],
      loading: false,
      error: null,
      query: savedQuery,
    };
  }

  componentDidMount() {
    this.getSongs(this.state.query || 'pop');
  }

  getSongs = async (term: string) => {
    this.setState({ loading: true, error: null });
    try {
      const songs = await fetchSongs(term);
      this.setState({ songs, loading: false });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      this.setState({ error: message, loading: false });
    }
  };

  handleSearch = (query: string) => {
    if (query === this.state.query) return;
    localStorage.setItem('searchQuery', query);
    this.setState({ query }, () => {
      this.getSongs(query);
    });
  };

  render() {
    const { songs, loading, error } = this.state;

    return (
      <ErrorBoundary>
        <header className="text-4xl text-center">
          <h1>Music Search App</h1>
        </header>
        <main>
          <section>
            <Search
              onSearch={this.handleSearch}
              initialValue={this.state.query}
            />
          </section>

          <section>
            <CardList songs={songs} loading={loading} error={error} />
          </section>
        </main>
      </ErrorBoundary>
    );
  }
}
