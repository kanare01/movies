import React from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { motion } from 'motion/react';

interface MovieGridProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

export const MovieGrid = ({ title, movies, onMovieClick }: MovieGridProps) => {
  return (
    <section className="px-8 md:px-16 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-white/90">
          {title}
        </h2>
        <a href="#" className="text-sm font-medium text-white/40 hover:text-white transition-colors uppercase tracking-widest">
          View All
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <MovieCard movie={movie} onClick={onMovieClick} />
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center">
            <p className="text-white/20 font-mono text-xs uppercase tracking-widest">No titles found in this sector of the CineVerse.</p>
          </div>
        )}
      </div>
    </section>
  );
};
