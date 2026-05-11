import { Component } from 'react';
import Search from './components/Search';
import CardList from './components/CardList';
import { fetchSongs, type Song } from './api/songs';

interface AppState {
  songs: Song[];
  loading: boolean;
  error: string | null;
  query: string;
  errorTest: boolean;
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
      errorTest: false,
    };
  }

  componentDidMount() {
    this.getSongs(this.state.query || 'rap');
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

  handleReset = () => {
    const query = this.state.query || 'rap';
    this.setState({ error: null, songs: [] }, () => {
      this.getSongs(query);
    });
  };

  render() {
    const { songs, loading, error, errorTest } = this.state;
    if (errorTest) throw new Error('Test error');

    return (
      <main>
        <header className="text-5xl text-center mt-10 font-semibold tracking-tight">
          <h1>Music Search App</h1>
        </header>
        <div>
          <section>
            <Search
              onSearch={this.handleSearch}
              initialValue={this.state.query}
            />
          </section>

          <section>
            <CardList
              songs={songs}
              loading={loading}
              error={error}
              onReset={this.handleReset}
            />
          </section>
        </div>
        <button
          onClick={() => this.setState({ errorTest: true })}
          className="pointer fixed bottom-10 right-10 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
        >
          Test Error
        </button>
      </main>
    );
  }
}
