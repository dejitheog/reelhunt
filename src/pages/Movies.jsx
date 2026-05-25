import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { discoverWithSort, getGenres } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import GenreFilter from '../components/GenreFilter';

const SORT_OPTIONS = [
  { value: 'popularity.desc',          label: 'Most Popular' },
  { value: 'vote_average.desc',        label: 'Top Rated' },
  { value: 'primary_release_date.desc',label: 'Newest First' },
  { value: 'revenue.desc',             label: 'Box Office' },
];

export default function Movies() {
  const [movies, setMovies]         = useState([]);
  const [genres, setGenres]         = useState([]);
  const [activeGenre, setActiveGenre] = useState(null);
  const [sortBy, setSortBy]         = useState('popularity.desc');
  const [page, setPage]             = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading]       = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    getGenres('movie').then(d => setGenres(d.genres || [])).catch(console.error);
  }, []);

  useEffect(() => {
    setMovies([]); setPage(1); fetch(1, true);
  }, [activeGenre, sortBy]);

  const fetch = async (p = 1, reset = false) => {
    p === 1 ? setLoading(true) : setLoadingMore(true);
    try {
      const data = await discoverWithSort('movie', sortBy, activeGenre, p);
      setMovies(prev => reset ? (data.results || []) : [...prev, ...(data.results || [])]);
      setTotalPages(data.total_pages || 1);
      setPage(p);
    } catch (e) { console.error(e); }
    finally { setLoading(false); setLoadingMore(false); }
  };

  return (
    <div className="page-wrapper pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Page header */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 pt-6">
          <p className="section-label mb-1.5">Browse</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cinema-white tracking-tight">Movies</h1>
        </motion.div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 min-w-0">
            <GenreFilter genres={genres} activeGenre={activeGenre} onSelect={setActiveGenre} />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal size={13} className="text-cinema-muted" strokeWidth={1.8} />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-cinema-raised border border-cinema-border text-cinema-text
                         text-[0.8rem] rounded-md px-3 py-1.5 outline-none
                         focus:border-white/20 cursor-pointer transition-colors"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-3.5 gap-y-8">
          {loading
            ? Array.from({ length: 18 }).map((_, i) => <SkeletonCard key={i} />)
            : movies.map((item, i) => (
                <MovieCard key={`${item.id}-${i}`} item={{ ...item, media_type: 'movie' }} index={i % 18} />
              ))}
        </div>

        {/* Load more */}
        {!loading && page < totalPages && (
          <div className="mt-12 text-center">
            <button
              onClick={() => fetch(page + 1)}
              disabled={loadingMore}
              className="px-7 py-2.5 bg-cinema-raised border border-cinema-border
                         hover:border-white/20 text-cinema-text hover:text-cinema-white
                         rounded-lg text-[0.83rem] font-medium transition-all duration-150 disabled:opacity-40"
            >
              {loadingMore ? 'Loading...' : 'Load more'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
