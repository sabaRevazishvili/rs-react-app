import { useEffect, useState } from 'react';
import Search from '../components/Search';
import CardList from '../components/CardList';
import { useSongs } from '../hooks/useSongs';

const Main = () => {
  const [query, setQuery] = useState(localStorage.getItem('searchQuery') ?? '');
  const [errorTest, setErrorTest] = useState(false);
  const { songs, loading, error, getSongs, setError, setSongs } = useSongs();
  useEffect(() => {
    const searchTerm = query || 'rap';
    getSongs(searchTerm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (q: string) => {
    if (q === query) return;
    localStorage.setItem('searchQuery', q);
    setQuery(q);
    getSongs(q);
  };

  const handleReset = () => {
    const q = query || 'rap';
    setError(null);
    setSongs([]);
    getSongs(q);
  };

  if (errorTest) throw new Error('Test error');

  return (
    <main>
      <header className="text-5xl text-center mt-10 font-semibold tracking-tight">
        <h1>Music Search</h1>
      </header>
      <div>
        <section>
          <Search onSearch={handleSearch} initialValue={query} />
        </section>

        <section>
          <CardList
            songs={songs}
            loading={loading}
            error={error}
            onReset={handleReset}
          />
        </section>
      </div>
      <button
        onClick={() => setErrorTest(true)}
        className="pointer fixed bottom-10 right-10 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
      >
        Test Error
      </button>
    </main>
  );
};

export default Main;
