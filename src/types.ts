export interface Movie {
  id: string;
  title: string;
  year: string;
  rating: number;
  duration: string;
  genres: string[];
  description: string;
  director: string;
  cast: string[];
  posterUrl: string;
  backdropUrl: string;
  type: 'movie' | 'tv';
  trailerUrl?: string;
}

export interface MovieCategory {
  title: string;
  movies: Movie[];
}
