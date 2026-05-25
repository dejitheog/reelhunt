import { motion } from 'framer-motion';
import { Heart, Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import MovieCard from '../components/MovieCard';

export default function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div className="page-wrapper pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <Heart size={22} className="text-cinema-amber" fill="currentColor" />
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-cinema-white">My Favourites</h1>
          </div>
          <p className="text-cinema-muted text-sm pl-9">
            {favourites.length > 0
              ? `${favourites.length} saved title${favourites.length !== 1 ? 's' : ''}`
              : 'Your saved collection'}
          </p>
        </motion.div>

        {favourites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-24 h-24 rounded-full bg-cinema-card border border-cinema-border flex items-center justify-center mb-6">
              <Film size={36} className="text-cinema-muted" />
            </div>
            <h2 className="font-display text-2xl font-bold text-cinema-white mb-2">Nothing saved yet</h2>
            <p className="text-cinema-muted text-sm max-w-xs mb-8">
              Browse movies and TV shows and tap the heart icon to save them here.
            </p>
            <div className="flex gap-3">
              <Link
                to="/movies"
                className="px-5 py-2.5 bg-cinema-amber text-black font-semibold rounded-xl text-sm hover:bg-cinema-amber-light transition-colors"
              >
                Browse Movies
              </Link>
              <Link
                to="/tv"
                className="px-5 py-2.5 glass border border-cinema-border text-cinema-text rounded-xl text-sm hover:border-cinema-amber/40 hover:text-cinema-amber transition-all"
              >
                Browse TV Shows
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favourites.map((item, i) => (
              <MovieCard key={`${item.id}-${item.media_type}`} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
