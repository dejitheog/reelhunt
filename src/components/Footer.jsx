import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 sm:mt-24 border-t border-cinema-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">

        <div className="flex flex-col sm:flex-row items-center sm:items-start
                        justify-between gap-6 text-center sm:text-left">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-sm bg-cinema-amber flex items-center justify-center">
                <span className="text-black font-black text-[10px] font-body">R</span>
              </div>
              <span className="font-display font-bold text-base text-cinema-white">
                Reel<span className="text-cinema-amber">Hunt</span>
              </span>
            </Link>
            <p className="text-cinema-muted text-[0.72rem] leading-relaxed max-w-[220px] mx-auto sm:mx-0">
              A movie & TV discovery app. Not affiliated with TMDB.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center sm:justify-end gap-x-5 gap-y-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/movies', label: 'Movies' },
              { to: '/tv', label: 'TV Shows' },
              { to: '/favourites', label: 'Favourites' },
            ].map(({ to, label }) => (
              <Link key={to} to={to}
                className="text-cinema-muted hover:text-cinema-text text-[0.75rem] font-medium transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 sm:mt-8 pt-5 border-t border-cinema-border/30
                        flex flex-col sm:flex-row items-center justify-between
                        gap-1.5 text-cinema-muted text-[0.68rem] text-center">
          {/* <span>© {new Date().getFullYear()} ReelHunt. Built with React + Vite.</span>
          <span>Powered by the TMDB API.</span> */}
        </div>
      </div>
    </footer>
  );
}
