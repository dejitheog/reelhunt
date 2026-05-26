import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar, Heart, ArrowLeft, Play } from 'lucide-react';
import {
  getMovieDetails, getTVDetails, getMovieCredits, getSimilar,
  getMovieVideos, IMG_ORIGINAL, IMG_BASE, IMG_W300
} from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import { useFavourites } from '../context/FavouritesContext';

export default function MovieDetail() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const mediaType = type || 'movie';

  const [details, setDetails]   = useState(null);
  const [credits, setCredits]   = useState(null);
  const [similar, setSimilar]   = useState([]);
  const [trailer, setTrailer]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const { isFavourite, toggleFavourite } = useFavourites();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [det, cred, sim, vids] = await Promise.all([
          mediaType === 'movie' ? getMovieDetails(id) : getTVDetails(id),
          getMovieCredits(id, mediaType),
          getSimilar(mediaType, id),
          getMovieVideos(id, mediaType),
        ]);
        setDetails(det);
        setCredits(cred);
        setSimilar((sim.results || []).slice(0, 12));
        setTrailer((vids.results || []).find(v => v.type === 'Trailer' && v.site === 'YouTube') || null);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
    window.scrollTo(0, 0);
  }, [id, mediaType]);

  if (loading) return <DetailSkeleton />;
  if (!details) return (
    <div className="pt-32 text-center text-cinema-muted px-4">
      <p>Could not load details.</p>
      <button onClick={() => navigate(-1)} className="mt-4 text-cinema-amber underline text-sm">Go back</button>
    </div>
  );

  const title      = details.title || details.name || 'Unknown';
  const tagline    = details.tagline || '';
  const overview   = details.overview || '';
  const rating     = details.vote_average?.toFixed(1) || 'N/A';
  const year       = (details.release_date || details.first_air_date || '').slice(0, 4);
  const runtime    = details.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : details.episode_run_time?.[0] ? `~${details.episode_run_time[0]}m / ep` : null;
  const genres     = details.genres || [];
  const cast       = (credits?.cast || []).slice(0, 14);
  const backdropUrl = details.backdrop_path ? `${IMG_ORIGINAL}${details.backdrop_path}` : null;
  const posterUrl  = details.poster_path ? `${IMG_BASE}${details.poster_path}` : null;
  const fav        = isFavourite(details.id, mediaType);

  return (
    <div className="page-wrapper">

      {/* ── BACKDROP ── */}
      <div className="relative h-[45vh] sm:h-[55vh] md:h-[60vh] overflow-hidden">
        {backdropUrl && (
          <img src={backdropUrl} alt={title} className="w-full h-full object-cover object-top" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/50 to-[#0D0D0D]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/60 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-16 sm:top-20 left-4 sm:left-6 flex items-center gap-1.5
                     bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg
                     text-cinema-text hover:text-white transition-colors text-[0.8rem]"
        >
          <ArrowLeft size={14} strokeWidth={1.8} /> Back
        </button>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-32 relative z-10 pb-16">

        {/* Poster + Info row */}
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-8">

          {/* Poster — smaller on mobile, hidden on very small if needed */}
          {posterUrl && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="shrink-0 w-28 sm:w-44 md:w-56 mx-auto sm:mx-0"
            >
              <img
                src={posterUrl}
                alt={title}
                className="w-full rounded-lg shadow-2xl shadow-black/70 border border-white/8"
              />
            </motion.div>
          )}

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 pt-0 sm:pt-8 text-center sm:text-left"
          >
            {tagline && (
              <p className="text-cinema-amber font-display italic text-xs sm:text-sm mb-2 opacity-75">
                {tagline}
              </p>
            )}

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl
                           font-bold text-white leading-tight mb-3 sm:mb-4">
              {title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4 text-sm">
              <span className="flex items-center gap-1.5 text-cinema-amber font-semibold text-[0.85rem]">
                <Star size={13} fill="currentColor" /> {rating}
                <span className="text-cinema-muted font-normal text-xs">/ 10</span>
              </span>
              {year && (
                <span className="flex items-center gap-1.5 text-cinema-muted text-[0.82rem]">
                  <Calendar size={12} /> {year}
                </span>
              )}
              {runtime && (
                <span className="flex items-center gap-1.5 text-cinema-muted text-[0.82rem]">
                  <Clock size={12} /> {runtime}
                </span>
              )}
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mb-4">
                {genres.map(g => (
                  <span key={g.id}
                    className="px-2.5 py-0.5 rounded-full text-[0.72rem] font-medium
                               border border-cinema-border bg-cinema-raised text-cinema-body">
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            {overview && (
              <p className="text-cinema-body text-[0.83rem] sm:text-[0.9rem] leading-relaxed
                            mb-5 sm:mb-6 max-w-2xl mx-auto sm:mx-0">
                {overview}
              </p>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-[0.82rem] px-4 sm:px-5 py-2 sm:py-2.5"
                >
                  <Play size={13} fill="currentColor" strokeWidth={0} />
                  Watch Trailer
                </a>
              )}
              <button
                onClick={() => toggleFavourite({ ...details, media_type: mediaType })}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg
                            text-[0.82rem] font-medium border transition-all duration-200 ${
                  fav
                    ? 'bg-cinema-amber/10 border-cinema-amber text-cinema-amber'
                    : 'bg-cinema-raised border-cinema-border text-cinema-muted hover:text-cinema-text hover:border-white/20'
                }`}
              >
                <Heart size={13} strokeWidth={1.8} fill={fav ? 'currentColor' : 'none'} />
                {fav ? 'Saved' : 'Save'}
              </button>
            </div>
          </motion.div>
        </div>

        {/* ── CAST ── */}
        {cast.length > 0 && (
          <section className="mt-10 sm:mt-14">
            <h2 className="font-body text-[0.95rem] sm:text-[1.05rem] font-semibold
                           text-cinema-white mb-4 sm:mb-5">Cast</h2>
            <div className="flex gap-3 sm:gap-4 overflow-x-auto hide-scrollbar pb-2">
              {cast.map(actor => (
                <div key={actor.id} className="shrink-0 w-16 sm:w-20 text-center">
                  <div className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-full overflow-hidden
                                  mx-auto mb-1.5 bg-cinema-raised border border-cinema-border">
                    {actor.profile_path ? (
                      <img src={`${IMG_W300}${actor.profile_path}`} alt={actor.name}
                        className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center
                                      text-cinema-muted text-sm font-semibold">
                        {actor.name?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <p className="text-cinema-text text-[0.68rem] sm:text-[0.72rem] font-medium
                                leading-tight line-clamp-2">{actor.name}</p>
                  <p className="text-cinema-muted text-[0.62rem] sm:text-[0.68rem] mt-0.5
                                line-clamp-1">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── SIMILAR ── */}
        {similar.length > 0 && (
          <section className="mt-10 sm:mt-14">
            <h2 className="font-body text-[0.95rem] sm:text-[1.05rem] font-semibold
                           text-cinema-white mb-4 sm:mb-5">More Like This</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6
                            gap-x-3 gap-y-6 sm:gap-x-3.5 sm:gap-y-8">
              {similar.map((item, i) => (
                <MovieCard key={item.id} item={{ ...item, media_type: mediaType }} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="page-wrapper">
      <div className="skeleton h-[45vh] sm:h-[55vh]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-24 sm:-mt-32 relative z-10 pb-16">
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-8">
          <div className="skeleton w-28 sm:w-44 md:w-56 aspect-[2/3] rounded-lg mx-auto sm:mx-0 shrink-0" />
          <div className="flex-1 sm:pt-8 space-y-3">
            <div className="skeleton h-7 w-3/4 rounded mx-auto sm:mx-0" />
            <div className="skeleton h-4 w-1/3 rounded mx-auto sm:mx-0" />
            <div className="skeleton h-20 w-full rounded" />
            <div className="skeleton h-9 w-32 rounded mx-auto sm:mx-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
