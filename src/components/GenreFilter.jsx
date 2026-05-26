import { motion } from 'framer-motion';

export default function GenreFilter({ genres, activeGenre, onSelect }) {
  return (
    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto hide-scrollbar pb-0.5">
      {[{ id: null, name: 'All' }, ...genres].map((genre) => (
        <motion.button
          key={genre.id ?? 'all'}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(genre.id)}
          className={`shrink-0 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-md
                      text-[0.72rem] sm:text-[0.78rem] font-medium
                      transition-all duration-150 ${
            activeGenre === genre.id
              ? 'bg-cinema-amber text-black'
              : 'bg-cinema-raised border border-cinema-border text-cinema-muted hover:text-cinema-text hover:border-white/15'
          }`}
        >
          {genre.name}
        </motion.button>
      ))}
    </div>
  );
}
