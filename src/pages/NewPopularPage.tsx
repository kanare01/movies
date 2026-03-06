import React, { useEffect, useState, useMemo } from 'react';
import { Movie } from '../types';
import { getTrendingMovies } from '../services/movieService';
import { MovieGrid } from '../components/MovieGrid';
import { FilterBar, FilterType } from '../components/FilterBar';
import { Loader2 } from 'lucide-react';

export const NewPopularPage = ({ onMovieClick }: { onMovieClick: (movie: Movie) => void }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>('popular');
  const [activeValue, setActiveValue] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getTrendingMovies();
        setMovies(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (activeFilter === 'recent') {
      result.sort((a, b) => parseInt(b.year) - parseInt(a.year));
    } else if (activeFilter === 'popular') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (activeFilter === 'az') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (activeFilter === 'genre' && activeValue) {
      result = result.filter(m => m.genres.includes(activeValue));
    } else if (activeFilter === 'year' && activeValue) {
      if (activeValue.endsWith('s')) {
        const decade = parseInt(activeValue);
        result = result.filter(m => {
          const year = parseInt(m.year);
          return year >= decade && year < decade + 10;
        });
      } else {
        result = result.filter(m => m.year === activeValue);
      }
    }

    return result;
  }, [movies, activeFilter, activeValue]);

  const handleFilterChange = (type: FilterType, value: string | null) => {
    setActiveFilter(type);
    setActiveValue(value);
  };

  if (isLoading) return (
    <div className="pt-32 flex justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-white/20" />
    </div>
  );

  return (
    <div className="pt-32 pb-24">
      <div className="px-8 md:px-16 mb-12">
        <h1 className="text-5xl font-serif font-bold tracking-tighter mb-4">New & Popular</h1>
        <p className="text-white/40 max-w-xl">The most talked about stories in the CineVerse, updated daily.</p>
      </div>

      <FilterBar 
        activeFilter={activeFilter} 
        activeValue={activeValue} 
        onFilterChange={handleFilterChange} 
      />

      <MovieGrid 
        title={activeValue ? `${activeValue} Trending` : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Trending`} 
        movies={filteredMovies} 
        onMovieClick={onMovieClick} 
      />

      {!activeValue && activeFilter === 'popular' && (
        <MovieGrid title="Top Rated" movies={[...movies].sort((a, b) => b.rating - a.rating)} onMovieClick={onMovieClick} />
      )}
    </div>
  );
};
