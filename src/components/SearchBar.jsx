import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Film, Tv } from 'lucide-react';
import { searchMulti, IMG_W300 } from '../api/tmdb';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchBar({ onClose }) {
  const [query, setQuery]             = useState('');
  const [results, setResults]         = useState([]);
  const [loading, setLoading]         = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debouncedQuery = useDebounce(query, 300);
  const inputRef       = useRef(null);
  const containerRef   = useRef(null);
  const navigate       = useNavigate();

  useEffect(() => {
    if (!debouncedQuery.trim()) { setResults([]); return; }
    (async () => {
      setLoading(true);
      try {
        const data = await searchMulti(debouncedQuery);
        setResults(
          (data.results || [])
            .filter(r => (r.media_type === 'movie' || r.media_type === 'tv') && r.poster_path)
            .slice(0, 6)
        );
      } catch { setResults([]); }
      finally { setLoading(false); }
    })();
  }, [debouncedQuery]);

  useEffect(() => {
    inputRef.current?.focus();
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) onClose?.();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex(i => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setActiveIndex(i => Math.max(i - 1, -1)); }
    if (e.key === 'Enter' && activeIndex >= 0) goTo(results[activeIndex]);
    if (e.key === 'Enter' && activeIndex === -1 && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`); onClose?.();
    }
    if (e.key === 'Escape') onClose?.();
  };

  const goTo = (item) => { navigate(`/${item.media_type}/${item.id}`); onClose?.(); setQuery(''); };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex items-center gap-2 sm:gap-2.5 bg-cinema-raised border border-cinema-border
                      rounded-lg px-3 sm:px-3.5 py-2 focus-within:border-white/20 transition-colors">
        <Search size={14} className="text-cinema-muted shrink-0" strokeWidth={1.8} />
        <input
          ref={inputRef}
          value={query}
          onChange={e => { setQuery(e.target.value); setActiveIndex(-1); }}
          onKeyDown={handleKeyDown}
          placeholder="Search movies & shows..."
          className="flex-1 bg-transparent text-cinema-text placeholder-cinema-muted
                     text-[0.82rem] outline-none font-body min-w-0"
        />
        {query && (
          <button onClick={() => setQuery('')}
            className="text-cinema-muted hover:text-cinema-text transition-colors shrink-0">
            <X size={13} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {(results.length > 0 || loading) && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute top-full mt-1.5 w-full bg-cinema-raised border border-cinema-border
                       rounded-lg overflow-hidden z-50 shadow-xl shadow-black/60"
          >
            {loading ? (
              <div className="px-4 py-3 text-cinema-muted text-xs">Searching...</div>
            ) : results.map((item, i) => {
              const title = item.title || item.name;
              const year  = (item.release_date || item.first_air_date || '').slice(0, 4);
              return (
                <button
                  key={item.id}
                  onClick={() => goTo(item)}
                  className={`flex items-center gap-3 w-full px-3 sm:px-3.5 py-2.5 text-left transition-colors
                    ${i === activeIndex ? 'bg-white/6' : 'hover:bg-white/4'}
                    ${i !== 0 ? 'border-t border-cinema-border/50' : ''}`}
                >
                  <img src={`${IMG_W300}${item.poster_path}`} alt={title}
                    className="w-7 h-10 object-cover rounded shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-cinema-text text-[0.78rem] font-medium truncate">{title}</p>
                    <p className="text-cinema-muted text-[0.68rem] mt-0.5">{year}</p>
                  </div>
                  <div className="text-cinema-muted shrink-0">
                    {item.media_type === 'movie' ? <Film size={12} /> : <Tv size={12} />}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
