import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Info, Star, ChevronRight, ArrowRight } from 'lucide-react';
import { getTrending, getPopularMovies, getTopRated, IMG_ORIGINAL } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

export default function Home() {
  const [hero, setHero]           = useState(null);
  const [trending, setTrending]   = useState([]);
  const [popular, setPopular]     = useState([]);
  const [topRatedTV, setTopRatedTV] = useState([]);
  const [loading, setLoading]     = useState(true);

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

  const heroTitle   = hero?.title || hero?.name || 'ReelHunt';
  const heroOverview = hero?.overview || '';
  const heroRating  = hero?.vote_average?.toFixed(1);
  const heroYear    = (hero?.release_date || hero?.first_air_date || '').slice(0, 4);
  const heroType    = hero?.media_type || 'movie';
  const backdropUrl = hero?.backdrop_path ? `${IMG_ORIGINAL}${hero.backdrop_path}` : null;

  return (
    <div className="page-wrapper">

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] max-h-[820px] flex items-end overflow-hidden">

        {/* Backdrop */}
        <div className="absolute inset-0">
          {backdropUrl && (
            <img src={backdropUrl} alt={heroTitle}
              className="w-full h-full object-cover object-top" />
          )}
          {/* Layered gradients for cinematic depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/85 via-[#0D0D0D]/30 to-transparent" />
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-radial-[ellipse_at_top_right] from-transparent to-[#0D0D0D]/40" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="max-w-[520px]"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="section-label">Trending Today</span>
              <span className="w-8 h-px bg-cinema-amber/40" />
              {heroRating && (
                <span className="flex items-center gap-1 text-cinema-amber text-xs font-semibold">
                  <Star size={11} fill="currentColor" /> {heroRating}
                </span>
              )}
              {heroYear && <span className="text-cinema-muted text-xs">{heroYear}</span>}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-bold
                         text-white leading-[1.08] tracking-tight mb-5"
            >
              {heroTitle}
            </motion.h1>

            {/* Overview */}
            {heroOverview && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="text-cinema-body text-[0.9rem] leading-relaxed line-clamp-2 mb-8 max-w-[440px]"
              >
                {heroOverview}
              </motion.p>
            )}

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex gap-3 flex-wrap"
            >
              <Link to={`/${heroType}/${hero?.id}`} className="btn-primary">
                <Play size={14} fill="currentColor" strokeWidth={0} />
                Watch Now
              </Link>
              <Link to={`/${heroType}/${hero?.id}`} className="btn-ghost">
                <Info size={14} strokeWidth={1.8} />
                More Info
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade into page */}
        <div className="absolute bottom-0 left-0 right-0 h-32
                        bg-gradient-to-t from-[#0D0D0D] to-transparent pointer-events-none" />
      </section>

      {/* ── CONTENT SECTIONS ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 space-y-16 -mt-2">
        <Row title="Trending Today"      linkTo="/movies" items={trending}   loading={loading} horizontal />
        <Row title="Popular Movies"      linkTo="/movies" items={popular}    loading={loading} />
        <Row title="Top Rated TV Shows"  linkTo="/tv"     items={topRatedTV} loading={loading} mediaType="tv" />
      </div>
    </div>
  );
}

/* ── Row component ── */
function Row({ title, linkTo, items, loading, horizontal = false, mediaType }) {
  const tagged = items.map(i => ({ ...i, media_type: i.media_type || mediaType || 'movie' }));

  return (
    <section>
      {/* Row header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2 className="font-body text-[1.05rem] font-semibold text-cinema-white tracking-tight">
            {title}
          </h2>
        </div>
        <Link
          to={linkTo}
          className="flex items-center gap-1 text-cinema-muted hover:text-cinema-text
                     text-[0.78rem] font-medium transition-colors duration-150 group"
        >
          See all
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-150" />
        </Link>
      </div>

      {/* Horizontal scroll row */}
      {horizontal ? (
        <div className="flex gap-3.5 overflow-x-auto hide-scrollbar pb-1 -mx-1 px-1">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="shrink-0 w-[130px] sm:w-[150px]"><SkeletonCard /></div>
              ))
            : tagged.map((item, i) => (
                <div key={item.id} className="shrink-0 w-[130px] sm:w-[150px]">
                  <MovieCard item={item} index={i} />
                </div>
              ))}
        </div>
      ) : (
        /* Standard grid */
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-3.5 gap-y-7">
          {loading
            ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
            : tagged.map((item, i) => <MovieCard key={item.id} item={item} index={i} />)}
        </div>
      )}
    </section>
  );
}
