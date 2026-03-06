import React, { useEffect, useState, useMemo } from 'react';
import { Movie } from '../types';
import { getMovies } from '../services/movieService';
import { Hero } from '../components/Hero';
import { MovieGrid } from '../components/MovieGrid';
import { FilterBar, FilterType } from '../components/FilterBar';
import { Loader2 } from 'lucide-react';

export const MoviesPage = ({ onMovieClick }: { onMovieClick: (movie: Movie) => void }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>('popular');
  const [activeValue, setActiveValue] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies('movie');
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

  const featured = movies.find(m => m.title === "Dune: Part Two") || movies[0];

  return (
    <div>
      {featured && <Hero movie={featured} onInfoClick={onMovieClick} />}
      <div className="relative z-10 -mt-32 pb-24">
        <FilterBar 
          activeFilter={activeFilter} 
          activeValue={activeValue} 
          onFilterChange={handleFilterChange} 
        />
        
        <MovieGrid 
          title={activeValue ? `${activeValue} Movies` : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Movies`} 
          movies={filteredMovies} 
          onMovieClick={onMovieClick} 
        />

        {!activeValue && activeFilter === 'popular' && (
          <>
            <MovieGrid title="Action & Adventure" movies={movies.filter(m => m.genres.includes('Action'))} onMovieClick={onMovieClick} />
            <MovieGrid title="Sci-Fi Favorites" movies={movies.filter(m => m.genres.includes('Sci-Fi'))} onMovieClick={onMovieClick} />
          </>
        )}
      </div>
    </div>
  );
};
