import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-cinema-border/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 group mb-2">
              <div className="w-5 h-5 rounded-sm bg-cinema-amber flex items-center justify-center">
                <span className="text-black font-black text-[10px] font-body">R</span>
              </div>
              <span className="font-display font-bold text-base text-cinema-white">
                Reel<span className="text-cinema-amber">Hunt</span>
              </span>
            </Link>
            <p className="text-cinema-muted text-xs leading-relaxed max-w-[260px]">
              A movie & TV discovery app. Not affiliated with or endorsed by TMDB.
            </p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {[
              { to: '/', label: 'Home' },
              { to: '/movies', label: 'Movies' },
              { to: '/tv', label: 'TV Shows' },
              { to: '/favourites', label: 'Favourites' },
            ].map(({ to, label }) => (
              <Link key={to} to={to}
                className="text-cinema-muted hover:text-cinema-text text-xs font-medium transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-cinema-border/30 flex flex-col sm:flex-row
                        items-center justify-between gap-2 text-cinema-muted text-[0.7rem]">
          {/* <span>© {new Date().getFullYear()} ReelHunt. Built with React + Vite.</span> */}
          <span>Powered by the TMDB API.</span>
        </div>
      </div>
    </footer>
  );
}
