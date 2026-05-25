import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { searchMulti } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (!query) return;
    setResults([]);
    setPage(1);
    fetchResults(1, true);
  }, [query]);

  const fetchResults = async (p = 1, reset = false) => {
    if (p === 1) setLoading(true); else setLoadingMore(true);
    try {
      const data = await searchMulti(query, p);
      const filtered = (data.results || []).filter(
        (r) => r.media_type === 'movie' || r.media_type === 'tv'
      );
      setResults((prev) => reset ? filtered : [...prev, ...filtered]);
      setTotalPages(data.total_pages || 1);
      setPage(p);
    } catch (err) { console.error(err); }
    finally { setLoading(false); setLoadingMore(false); }
  };

  return (
    <div className="page-wrapper pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Search size={18} className="text-cinema-amber" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cinema-white">
              Results for <span className="text-gradient">"{query}"</span>
            </h1>
          </div>
          {!loading && (
            <p className="text-cinema-muted text-sm pl-7">{results.length} titles found</p>
          )}
        </motion.div>

        {!loading && results.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-cinema-muted text-lg">No results found for "{query}"</p>
            <p className="text-cinema-muted text-sm mt-2">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : results.map((item, i) => (
                  <MovieCard key={`${item.id}-${i}`} item={item} index={i % 12} />
                ))}
          </div>
        )}

        {!loading && page < totalPages && (
          <div className="mt-10 text-center">
            <button
              onClick={() => fetchResults(page + 1)}
              disabled={loadingMore}
              className="px-8 py-3 bg-cinema-card border border-cinema-border hover:border-cinema-amber/50 text-cinema-text hover:text-cinema-amber rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-50"
            >
              {loadingMore ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
