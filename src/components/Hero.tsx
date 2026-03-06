import React from 'react';
import { Play, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
  onInfoClick: (movie: Movie) => void;
}

export const Hero = ({ movie, onInfoClick }: HeroProps) => {
  return (
    <div className="relative h-[90vh] w-full overflow-hidden">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img 
          src={movie.backdropUrl} 
          alt={movie.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-4xl">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1 px-2 py-1 bg-white/10 backdrop-blur-md rounded border border-white/20">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold">{movie.rating}</span>
            </div>
            <span className="text-xs font-medium text-white/60 uppercase tracking-widest">{movie.year} • {movie.duration}</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-[0.9] tracking-tighter text-glow">
            {movie.title}
          </h1>

          <p className="text-lg text-white/70 mb-8 line-clamp-3 max-w-2xl font-light leading-relaxed">
            {movie.description}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95">
              <Play className="w-5 h-5 fill-black" />
              Play Now
            </button>
            <button 
              onClick={() => onInfoClick(movie)}
              className="flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all transform hover:scale-105 active:scale-95"
            >
              <Info className="w-5 h-5" />
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
