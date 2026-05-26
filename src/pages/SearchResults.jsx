import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { searchMulti } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

export default function SearchResults() {
  const [searchParams]              = useSearchParams();
  const query                       = searchParams.get('q') || '';
  const [results, setResults]       = useState([]);
  const [loading, setLoading]       = useState(false);
  const [page, setPage]             = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (!query) return;
    setResults([]); setPage(1); fetchResults(1, true);
  }, [query]);

  const fetchResults = async (p = 1, reset = false) => {
    p === 1 ? setLoading(true) : setLoadingMore(true);
    try {
      const data = await searchMulti(query, p);
      const filtered = (data.results || []).filter(
        r => r.media_type === 'movie' || r.media_type === 'tv'
      );
      setResults(prev => reset ? filtered : [...prev, ...filtered]);
      setTotalPages(data.total_pages || 1);
      setPage(p);
    } catch (e) { console.error(e); }
    finally { setLoading(false); setLoadingMore(false); }
  };

  return (
    <div className="page-wrapper pt-16 sm:pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8 pt-5 sm:pt-6">
          <div className="flex items-center gap-2.5 mb-1">
            <Search size={16} className="text-cinema-amber" strokeWidth={1.8} />
            <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-cinema-white tracking-tight">
              Results for{' '}
              <span className="text-cinema-amber italic">"{query}"</span>
            </h1>
          </div>
          {!loading && (
            <p className="text-cinema-muted text-[0.75rem] sm:text-sm pl-7">
              {results.length} title{results.length !== 1 ? 's' : ''} found
            </p>
          )}
        </motion.div>

        {!loading && results.length === 0 ? (
          <div className="text-center py-20 sm:py-28 px-4">
            <p className="text-cinema-text text-base sm:text-lg mb-2">No results for "{query}"</p>
            <p className="text-cinema-muted text-[0.82rem]">Try searching for something else</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6
                          gap-x-3 gap-y-6 sm:gap-x-3.5 sm:gap-y-8">
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : results.map((item, i) => (
                  <MovieCard key={`${item.id}-${i}`} item={item} index={i % 12} />
                ))}
          </div>
        )}

        {!loading && page < totalPages && (
          <div className="mt-10 sm:mt-12 text-center">
            <button
              onClick={() => fetchResults(page + 1)}
              disabled={loadingMore}
              className="px-6 sm:px-7 py-2.5 bg-cinema-raised border border-cinema-border
                         hover:border-white/20 text-cinema-text hover:text-cinema-white
                         rounded-lg text-[0.82rem] font-medium transition-all disabled:opacity-40"
            >
              {loadingMore ? 'Loading...' : 'Load more'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
