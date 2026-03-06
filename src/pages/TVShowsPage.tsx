import React, { useEffect, useState, useMemo } from 'react';
import { Movie } from '../types';
import { getMovies } from '../services/movieService';
import { Hero } from '../components/Hero';
import { MovieGrid } from '../components/MovieGrid';
import { FilterBar, FilterType } from '../components/FilterBar';
import { Loader2 } from 'lucide-react';

export const TVShowsPage = ({ onMovieClick }: { onMovieClick: (movie: Movie) => void }) => {
  const [shows, setShows] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>('popular');
  const [activeValue, setActiveValue] = useState<string | null>(null);

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const data = await getMovies('tv');
        setShows(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchShows();
  }, []);

  const filteredShows = useMemo(() => {
    let result = [...shows];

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
  }, [shows, activeFilter, activeValue]);

  const handleFilterChange = (type: FilterType, value: string | null) => {
    setActiveFilter(type);
    setActiveValue(value);
  };

  if (isLoading) return (
    <div className="pt-32 flex justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-white/20" />
    </div>
  );

  const featured = shows.find(s => s.title === "The Last of Us") || shows[0];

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
          title={activeValue ? `${activeValue} Series` : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Series`} 
          movies={filteredShows} 
          onMovieClick={onMovieClick} 
        />

        {!activeValue && activeFilter === 'popular' && (
          <MovieGrid title="Drama Series" movies={shows.filter(m => m.genres.includes('Drama'))} onMovieClick={onMovieClick} />
        )}
      </div>
    </div>
  );
};
