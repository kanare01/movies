import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { getTMDB, mapTMDBMovie } from "./src/server/tmdb.js";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Genre mapping for TMDB
const GENRE_MAP: Record<number, string> = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime", 99: "Documentary",
  18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
  9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie", 53: "Thriller",
  10752: "War", 37: "Western", 10759: "Action & Adventure", 10762: "Kids", 10763: "News",
  10764: "Reality", 10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk", 10768: "War & Politics"
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  const getTMDBUrl = (path: string, params: Record<string, string> = {}) => {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) throw new Error("TMDB_API_KEY not found");
    const searchParams = new URLSearchParams({ api_key: apiKey, ...params });
    return `https://api.themoviedb.org/3${path}?${searchParams.toString()}`;
  };

  // API Routes
  app.get("/api/movies", async (req, res) => {
    try {
      const { type } = req.query;
      const endpoint = type === 'tv' ? '/tv/popular' : '/movie/popular';
      const response = await axios.get(getTMDBUrl(endpoint));
      
      const results = response.data.results.map((m: any) => ({
        ...mapTMDBMovie(m, type === 'tv' ? 'tv' : 'movie'),
        genres: (m.genre_ids || []).map((id: number) => GENRE_MAP[id]).filter(Boolean)
      }));
      res.json(results);
    } catch (error: any) {
      console.error("Error fetching movies:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/movies/trending", async (req, res) => {
    try {
      const response = await axios.get(getTMDBUrl('/trending/all/week'));
      
      const results = response.data.results.map((m: any) => ({
        ...mapTMDBMovie(m, m.media_type === 'tv' ? 'tv' : 'movie'),
        genres: (m.genre_ids || []).map((id: number) => GENRE_MAP[id]).filter(Boolean)
      }));
      
      res.json(results);
    } catch (error: any) {
      console.error("Error fetching trending:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/movies/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') return res.json([]);
      
      const response = await axios.get(getTMDBUrl('/search/multi', { query: q }));
      
      const results = response.data.results
        .filter((m: any) => m.media_type === 'movie' || m.media_type === 'tv')
        .map((m: any) => ({
          ...mapTMDBMovie(m, m.media_type === 'tv' ? 'tv' : 'movie'),
          genres: (m.genre_ids || []).map((id: number) => GENRE_MAP[id]).filter(Boolean)
        }));
      
      res.json(results);
    } catch (error: any) {
      console.error("Error searching movies:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/movies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { type } = req.query;
      const tmdb = getTMDB();
      
      let details;
      if (type === 'tv') {
        // Fallback to axios if SDK doesn't have tv
        const response = await axios.get(getTMDBUrl(`/tv/${id}`, { append_to_response: "credits,videos" }));
        details = response.data;
      } else {
        details = await tmdb.movies.details({ 
          movie_id: parseInt(id),
          append_to_response: ["credits", "videos"]
        });
      }
      
      res.json({
        ...mapTMDBMovie(details, type === 'tv' ? 'tv' : 'movie'),
        genres: details.genres.map((g: any) => g.name),
        cast: details.credits?.cast?.slice(0, 5).map((c: any) => c.name) || [],
        director: details.credits?.crew?.find((c: any) => c.job === 'Director')?.name || "Unknown"
      });
    } catch (error: any) {
      console.error("Error fetching movie details:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
