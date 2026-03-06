import { TMDB } from "@lorenzopant/tmdb";

const apiKey = process.env.TMDB_API_KEY;

export const tmdb = apiKey ? new TMDB(apiKey, {
  language: "en-US",
  region: "US",
}) : null;

export const getTMDB = () => {
  if (!tmdb) {
    throw new Error("TMDB_API_KEY is not configured. Please add it to your environment variables.");
  }
  return tmdb;
};

// Helper to map TMDB movie to our Movie type
export const mapTMDBMovie = (tmdbMovie: any, type: 'movie' | 'tv'): any => {
  const baseUrl = "https://image.tmdb.org/t/p/original";
  return {
    id: tmdbMovie.id.toString(),
    title: tmdbMovie.title || tmdbMovie.name,
    year: (tmdbMovie.release_date || tmdbMovie.first_air_date || "").split("-")[0],
    rating: tmdbMovie.vote_average,
    duration: type === 'movie' ? "2h 15m" : "1 Season", // TMDB details would give exact, but for list we can default or fetch details
    genres: [], // We'd need to map genre_ids or fetch details
    description: tmdbMovie.overview,
    director: "Unknown", // Needs credits
    cast: [], // Needs credits
    posterUrl: tmdbMovie.poster_path ? `${baseUrl}${tmdbMovie.poster_path}` : "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
    backdropUrl: tmdbMovie.backdrop_path ? `${baseUrl}${tmdbMovie.backdrop_path}` : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
    type: type
  };
};
