import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Info, Star, ArrowRight } from 'lucide-react';
import { getTrending, getPopularMovies, getTopRated, IMG_ORIGINAL } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

export default function Home() {
  const [hero, setHero]             = useState(null);
  const [trending, setTrending]     = useState([]);
  const [popular, setPopular]       = useState([]);
  const [topRatedTV, setTopRatedTV] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [tData, pData, tvData] = await Promise.all([
          getTrending('all', 'day'),
          getPopularMovies(1),
          getTopRated('tv', 1),
        ]);
        const tr = tData.results || [];
        setTrending(tr.slice(0, 14));
        setHero(tr.find(i => i.backdrop_path) || tr[0]);
        setPopular((pData.results || []).slice(0, 12));
        setTopRatedTV((tvData.results || []).slice(0, 12));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
  }, []);

  const heroTitle    = hero?.title || hero?.name || 'ReelHunt';
  const heroOverview = hero?.overview || '';
  const heroRating   = hero?.vote_average?.toFixed(1);
  const heroYear     = (hero?.release_date || hero?.first_air_date || '').slice(0, 4);
  const heroType     = hero?.media_type || 'movie';
  const backdropUrl  = hero?.backdrop_path ? `${IMG_ORIGINAL}${hero.backdrop_path}` : null;

  return (
    <div className="page-wrapper">

      {/* ── HERO ── */}
      <section className="relative h-[75vh] sm:h-[85vh] min-h-[500px] max-h-[820px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          {backdropUrl && (
            <img src={backdropUrl} alt={heroTitle}
              className="w-full h-full object-cover object-center sm:object-top" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-[90%] sm:max-w-[520px]"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-2.5 mb-3 sm:mb-5"
            >
              <span className="section-label text-[0.65rem] sm:text-[0.7rem]">Trending Today</span>
              <span className="w-6 sm:w-8 h-px bg-cinema-amber/40" />
              {heroRating && (
                <span className="flex items-center gap-1 text-cinema-amber text-[0.72rem] font-semibold">
                  <Star size={10} fill="currentColor" /> {heroRating}
                </span>
              )}
              {heroYear && <span className="text-cinema-muted text-[0.72rem]">{heroYear}</span>}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-display text-[2rem] sm:text-[2.6rem] lg:text-[3.5rem]
                         font-bold text-white leading-[1.1] tracking-tight mb-3 sm:mb-5"
            >
              {heroTitle}
            </motion.h1>

            {/* Overview — hidden on very small screens */}
            {heroOverview && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="hidden sm:block text-cinema-body text-[0.88rem] leading-relaxed
                           line-clamp-2 mb-6 sm:mb-8 max-w-[440px]"
              >
                {heroOverview}
              </motion.p>
            )}

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex gap-2.5 sm:gap-3"
            >
              <Link to={`/${heroType}/${hero?.id}`} className="btn-primary text-[0.82rem] sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
                <Play size={13} fill="currentColor" strokeWidth={0} />
                Watch Now
              </Link>
              <Link to={`/${heroType}/${hero?.id}`} className="btn-ghost text-[0.82rem] sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
                <Info size={13} strokeWidth={1.8} />
                More Info
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0D0D0D] to-transparent pointer-events-none" />
      </section>

      {/* ── SECTIONS ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12 sm:space-y-16 mt-2">
        <Row title="Trending Today"     linkTo="/movies" items={trending}   loading={loading} horizontal />
        <Row title="Popular Movies"     linkTo="/movies" items={popular}    loading={loading} />
        <Row title="Top Rated TV Shows" linkTo="/tv"     items={topRatedTV} loading={loading} mediaType="tv" />
      </div>
    </div>
  );
}

function Row({ title, linkTo, items, loading, horizontal = false, mediaType }) {
  const tagged = items.map(i => ({ ...i, media_type: i.media_type || mediaType || 'movie' }));

  return (
    <section>
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h2 className="font-body text-[0.95rem] sm:text-[1.05rem] font-semibold text-cinema-white tracking-tight">
          {title}
        </h2>
        <Link
          to={linkTo}
          className="flex items-center gap-1 text-cinema-muted hover:text-cinema-text
                     text-[0.75rem] font-medium transition-colors group"
        >
          See all
          <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {horizontal ? (
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1 -mx-1 px-1">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="shrink-0 w-[110px] sm:w-[140px]"><SkeletonCard /></div>
              ))
            : tagged.map((item, i) => (
                <div key={item.id} className="shrink-0 w-[110px] sm:w-[140px]">
                  <MovieCard item={item} index={i} />
                </div>
              ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-3.5 sm:gap-y-8">
          {loading
            ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
            : tagged.map((item, i) => <MovieCard key={item.id} item={item} index={i} />)}
        </div>
      )}
    </section>
  );
}
