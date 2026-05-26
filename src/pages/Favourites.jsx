import { motion } from 'framer-motion';
import { Heart, Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import MovieCard from '../components/MovieCard';

export default function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div className="page-wrapper pt-16 sm:pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8 pt-5 sm:pt-6">
          <div className="flex items-center gap-2.5 mb-1">
            <Heart size={18} className="text-cinema-amber" fill="currentColor" />
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-cinema-white tracking-tight">
              My Favourites
            </h1>
          </div>
          <p className="text-cinema-muted text-[0.78rem] sm:text-sm pl-7">
            {favourites.length > 0
              ? `${favourites.length} saved title${favourites.length !== 1 ? 's' : ''}`
              : 'Your saved collection'}
          </p>
        </motion.div>

        {favourites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 sm:py-32 text-center px-4"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cinema-raised border border-cinema-border
                            flex items-center justify-center mb-5">
              <Film size={28} className="text-cinema-muted" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-cinema-white mb-2">
              Nothing saved yet
            </h2>
            <p className="text-cinema-muted text-[0.82rem] sm:text-sm max-w-xs mb-7 leading-relaxed">
              Browse movies and TV shows and tap the heart icon to save them here.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <Link to="/movies"
                className="btn-primary justify-center text-[0.82rem] px-5 py-2.5">
                Browse Movies
              </Link>
              <Link to="/tv"
                className="btn-ghost justify-center text-[0.82rem] px-5 py-2.5">
                Browse TV Shows
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6
                          gap-x-3 gap-y-6 sm:gap-x-3.5 sm:gap-y-8">
            {favourites.map((item, i) => (
              <MovieCard key={`${item.id}-${item.media_type}`} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
