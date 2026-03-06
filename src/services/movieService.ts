import { Movie } from "../types";

export async function getMovies(type?: 'movie' | 'tv'): Promise<Movie[]> {
  const url = type ? `/api/movies?type=${type}` : '/api/movies';
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch movies");
  return response.json();
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const response = await fetch("/api/movies/trending");
  if (!response.ok) throw new Error("Failed to fetch trending movies");
  return response.json();
}

export async function searchMovies(query: string): Promise<Movie[]> {
  const response = await fetch(`/api/movies/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error("Failed to search movies");
  return response.json();
}

export async function getMovieDetails(id: string, type: 'movie' | 'tv'): Promise<Movie> {
  const response = await fetch(`/api/movies/${id}?type=${type}`);
  if (!response.ok) throw new Error("Failed to fetch movie details");
  return response.json();
}

export async function getRecommendedMovies(movieId: string): Promise<Movie[]> {
  const movies = await getTrendingMovies();
  return movies.filter(m => m.id !== movieId).slice(0, 4);
}
