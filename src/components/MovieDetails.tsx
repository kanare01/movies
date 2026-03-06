import React from 'react';
import { X, Star, Play, Plus, ThumbsUp, Clock, Calendar, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie } from '../types';

interface MovieDetailsProps {
  movie: Movie | null;
  onClose: () => void;
}

export const MovieDetails = ({ movie, onClose }: MovieDetailsProps) => {
  if (!movie) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl glass shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-black/40 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative h-64 md:h-96 w-full">
            <img 
              src={movie.backdropUrl} 
              alt={movie.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
            
            <div className="absolute bottom-8 left-8 md:left-12">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-tighter">{movie.title}</h2>
              <div className="flex flex-wrap items-center gap-4">
                <button className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-white/90 transition-all">
                  <Play className="w-5 h-5 fill-black" />
                  Play
                </button>
                <button className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition-all">
                  <Plus className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition-all">
                  <ThumbsUp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div className="flex items-center gap-6 text-sm font-medium text-white/60">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-white">{movie.rating} Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration}</span>
                </div>
              </div>

              <p className="text-xl text-white/80 leading-relaxed font-light">
                {movie.description}
              </p>

              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map(actor => (
                    <span key={actor} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Director</h3>
                <p className="text-lg font-medium">{movie.director}</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map(genre => (
                    <span key={genre} className="text-sm text-white/80">{genre}</span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-white/60">
                  <Film className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Movie Info</span>
                </div>
                <p className="text-sm text-white/40 leading-relaxed">
                  This movie is curated for fans of high-quality cinematic storytelling and deep character arcs.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
