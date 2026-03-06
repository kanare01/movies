import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { MovieDetails } from './components/MovieDetails';
import { Movie } from './types';
import { searchMovies, getMovieDetails } from './services/movieService';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Film, X } from 'lucide-react';

// Pages
import { MoviesPage } from './pages/MoviesPage';
import { TVShowsPage } from './pages/TVShowsPage';
import { NewPopularPage } from './pages/NewPopularPage';
import { MovieGrid } from './components/MovieGrid';

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchResults, setSearchResults] = useState<Movie[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const handleSearch = async (query: string) => {
    try {
      setIsSearching(true);
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleMovieClick = async (movie: Movie) => {
    try {
      setIsLoadingDetails(true);
      setSelectedMovie(movie); // Show partial details immediately
      const fullDetails = await getMovieDetails(movie.id, movie.type);
      setSelectedMovie(fullDetails);
    } catch (err) {
      console.error('Failed to fetch details:', err);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] selection:bg-white selection:text-black">
        <Navbar onSearch={handleSearch} />
        
        {isLoadingDetails && (
          <div className="fixed top-4 right-8 z-[100]">
            <Loader2 className="w-4 h-4 animate-spin text-white/40" />
          </div>
        )}
        
        <main>
          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div 
                key="searching"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pt-32 px-8 md:px-16 text-center"
              >
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-white/20" />
                <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Searching the CineVerse...</p>
              </motion.div>
            ) : searchResults ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="pt-32"
              >
                <div className="px-8 md:px-16 mb-8 flex items-center justify-between">
                  <h2 className="text-3xl font-serif font-bold">Search Results</h2>
                  <button 
                    onClick={() => setSearchResults(null)}
                    className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white transition-all flex items-center gap-2"
                  >
                    Clear Results
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <MovieGrid 
                  title="" 
                  movies={searchResults} 
                  onMovieClick={handleMovieClick} 
                />
              </motion.div>
            ) : (
              <Routes>
                <Route path="/" element={<Navigate to="/movies" replace />} />
                <Route path="/movies" element={<MoviesPage onMovieClick={handleMovieClick} />} />
                <Route path="/tv-shows" element={<TVShowsPage onMovieClick={handleMovieClick} />} />
                <Route path="/new-popular" element={<NewPopularPage onMovieClick={handleMovieClick} />} />
              </Routes>
            )}
          </AnimatePresence>
        </main>

        <footer className="px-8 md:px-16 py-24 border-t border-white/5 bg-black/40">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Film className="w-6 h-6 text-white fill-white" />
                <span className="text-xl font-serif font-bold tracking-tighter text-white">CINEVERSE</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                Experience the best of cinema. Discover the stories that matter most.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/60">Platform</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><a href="#" className="hover:text-white transition-colors">Browse Movies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TV Shows</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Watchlist</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Recommendations</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/60">Support</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Preferences</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/60">Newsletter</h4>
              <p className="text-sm text-white/40">Get the latest updates on new releases and features.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:border-white/20"
                />
                <button className="px-6 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-white/90 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 text-xs font-mono text-white/20 uppercase tracking-widest">
            <p>© 2024 CineVerse. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">YouTube</a>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {selectedMovie && (
            <MovieDetails 
              movie={selectedMovie} 
              onClose={() => setSelectedMovie(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}
