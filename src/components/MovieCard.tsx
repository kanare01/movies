import React from 'react';
import { motion } from 'motion/react';
import { Star, Play } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export const MovieCard = ({ movie, onClick }: MovieCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative group cursor-pointer aspect-[2/3] rounded-2xl overflow-hidden glass"
      onClick={() => onClick(movie)}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold">{movie.rating}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{movie.title}</h3>
          <p className="text-xs text-white/60 mb-4">{movie.genres.join(', ')}</p>
          
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white hover:text-black transition-all">
            <Play className="w-5 h-5 fill-current" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
