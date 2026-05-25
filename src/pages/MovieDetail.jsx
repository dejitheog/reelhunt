import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, Clock, Calendar, Heart, ArrowLeft, ExternalLink, Play
} from 'lucide-react';
import {
  getMovieDetails, getTVDetails, getMovieCredits, getSimilar,
  getMovieVideos, IMG_ORIGINAL, IMG_BASE, IMG_W300
} from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { useFavourites } from '../context/FavouritesContext';

export default function MovieDetail() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const mediaType = type || 'movie';

  const [details, setDetails] = useState(null);
  const [credits, setCredits] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavourite, toggleFavourite } = useFavourites();

  useEffect(() => {
    const fetch = async () => {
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
        const yt = (vids.results || []).find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        );
        setTrailer(yt || null);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
    window.scrollTo(0, 0);
  }, [id, mediaType]);

  if (loading) return <DetailSkeleton />;
  if (!details) return (
    <div className="pt-32 text-center text-cinema-muted">
      <p>Could not load details.</p>
      <button onClick={() => navigate(-1)} className="mt-4 text-cinema-amber underline text-sm">Go back</button>
    </div>
  );

  const title = details.title || details.name || 'Unknown';
  const tagline = details.tagline || '';
  const overview = details.overview || '';
  const rating = details.vote_average?.toFixed(1) || 'N/A';
  const year = (details.release_date || details.first_air_date || '').slice(0, 4);
  const runtime = details.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : details.episode_run_time?.[0]
    ? `~${details.episode_run_time[0]}m / ep`
    : null;
  const genres = details.genres || [];
  const cast = (credits?.cast || []).slice(0, 12);
  const backdropUrl = details.backdrop_path
    ? `${IMG_ORIGINAL}${details.backdrop_path}`
    : null;
  const posterUrl = details.poster_path ? `${IMG_BASE}${details.poster_path}` : null;
  const fav = isFavourite(details.id, mediaType);

  return (
    <div className="page-wrapper">
      {/* Backdrop */}
      <div className="relative h-[55vh] sm:h-[65vh] overflow-hidden">
        {backdropUrl && (
          <img src={backdropUrl} alt={title} className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-cinema-black/50 to-cinema-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-cinema-black/70 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-20 left-4 sm:left-6 flex items-center gap-2 glass px-3 py-2 rounded-lg text-cinema-text hover:text-cinema-amber transition-colors text-sm"
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-32 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          {posterUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="shrink-0 w-40 sm:w-52 md:w-64 mx-auto md:mx-0"
            >
              <img
                src={posterUrl}
                alt={title}
                className="w-full rounded-2xl shadow-2xl shadow-black/60 border border-cinema-border/40"
              />
            </motion.div>
          )}

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 pt-2 md:pt-10"
          >
            {tagline && (
              <p className="text-cinema-amber font-display italic text-sm mb-2 opacity-80">{tagline}</p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              {title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mb-5 text-sm">
              <span className="flex items-center gap-1.5 text-cinema-amber font-semibold">
                <Star size={15} fill="currentColor" /> {rating}
                <span className="text-cinema-muted font-normal">/ 10</span>
              </span>
              {year && (
                <span className="flex items-center gap-1.5 text-cinema-muted">
                  <Calendar size={13} /> {year}
                </span>
              )}
              {runtime && (
                <span className="flex items-center gap-1.5 text-cinema-muted">
                  <Clock size={13} /> {runtime}
                </span>
              )}
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-1 rounded-full text-xs font-medium border border-cinema-border bg-cinema-card text-cinema-text"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            {overview && (
              <p className="text-cinema-text text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                {overview}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-cinema-amber hover:bg-cinema-amber-light text-black font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-cinema-amber/25"
                >
                  <Play size={14} fill="currentColor" /> Watch Trailer
                </a>
              )}
              <button
                onClick={() => toggleFavourite({ ...details, media_type: mediaType })}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${
                  fav
                    ? 'bg-cinema-amber/10 border-cinema-amber text-cinema-amber'
                    : 'glass border-cinema-border text-cinema-muted hover:text-cinema-amber hover:border-cinema-amber/50'
                }`}
              >
                <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
                {fav ? 'Saved' : 'Add to Favourites'}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Cast */}
        {cast.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-xl font-bold text-cinema-white mb-5">Cast</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
              {cast.map((actor) => (
                <div key={actor.id} className="shrink-0 w-24 text-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-2 bg-cinema-card border border-cinema-border">
                    {actor.profile_path ? (
                      <img
                        src={`${IMG_W300}${actor.profile_path}`}
                        alt={actor.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-cinema-muted text-xs">
                        {actor.name?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <p className="text-cinema-white text-xs font-medium leading-tight line-clamp-2">{actor.name}</p>
                  <p className="text-cinema-muted text-xs mt-0.5 line-clamp-1">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-xl font-bold text-cinema-white mb-5">More Like This</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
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
    <div className="page-wrapper pt-0">
      <div className="skeleton h-[55vh]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-32 relative z-10 pb-16">
        <div className="flex gap-8">
          <div className="skeleton w-64 h-96 rounded-2xl shrink-0" />
          <div className="flex-1 pt-10 space-y-4">
            <div className="skeleton h-8 w-2/3 rounded" />
            <div className="skeleton h-5 w-1/4 rounded" />
            <div className="skeleton h-24 w-full rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}
