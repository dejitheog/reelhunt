import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import { IMG_BASE } from '../api/tmdb';
import { useFavourites } from '../context/FavouritesContext';

const FALLBACK = 'https://via.placeholder.com/500x750/161616/5A5A65?text=No+Poster';

export default function MovieCard({ item, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const { isFavourite, toggleFavourite } = useFavourites();

  const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
  const title     = item.title || item.name || 'Unknown';
  const year      = (item.release_date || item.first_air_date || '').slice(0, 4);
  const rating    = item.vote_average ? item.vote_average.toFixed(1) : null;
  const posterUrl = item.poster_path && !imgError ? `${IMG_BASE}${item.poster_path}` : FALLBACK;
  const fav       = isFavourite(item.id, mediaType);

  const handleFavClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavourite({ ...item, media_type: mediaType });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4) }}
      className="group"
    >
      <Link to={`/${mediaType}/${item.id}`} className="block">
        <div className="movie-card relative">
          {/* Poster */}
          <div className="aspect-[2/3] overflow-hidden">
            <img
              src={posterUrl}
              alt={title}
              onError={() => setImgError(true)}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-250
                          flex flex-col justify-end p-2 sm:p-3">
            <p className="text-white text-[0.72rem] sm:text-[0.78rem] font-semibold
                          leading-snug line-clamp-2 mb-1.5">
              {title}
            </p>
            <span className="text-[0.65rem] sm:text-[0.7rem] text-white/60 font-medium tracking-wide uppercase">
              View Details →
            </span>
          </div>

          {/* Rating badge */}
          {rating && (
            <div className="absolute top-1.5 left-1.5 flex items-center gap-0.5
                            bg-black/75 backdrop-blur-sm px-1.5 py-0.5 rounded
                            text-[0.62rem] sm:text-[0.68rem] font-semibold text-white/90">
              <Star size={8} className="text-cinema-amber shrink-0" fill="currentColor" />
              {rating}
            </div>
          )}

          {/* Fav button */}
          <button
            onClick={handleFavClick}
            className={`absolute top-1.5 right-1.5 p-1 sm:p-1.5 rounded transition-all duration-200
              ${fav
                ? 'opacity-100 text-cinema-amber'
                : 'opacity-0 group-hover:opacity-100 text-white/70 hover:text-cinema-amber'
              }`}
          >
            <Heart size={12} strokeWidth={1.8} fill={fav ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title below */}
        <div className="mt-2 px-0.5">
          <p className="text-cinema-text text-[0.75rem] sm:text-[0.82rem] font-medium
                        leading-snug line-clamp-1 group-hover:text-cinema-white transition-colors duration-150">
            {title}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            {year && <span className="text-cinema-muted text-[0.65rem] sm:text-[0.72rem]">{year}</span>}
            <span className="text-cinema-muted text-[0.6rem] sm:text-[0.65rem] uppercase tracking-wider">
              {mediaType === 'tv' ? 'Series' : 'Film'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
