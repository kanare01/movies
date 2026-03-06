import React from 'react';
import { Search, Bell, User, Film } from 'lucide-react';
import { motion } from 'motion/react';

import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onSearch: (query: string) => void;
}

export const Navbar = ({ onSearch }: NavbarProps) => {
  const [query, setQuery] = React.useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm"
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <Film className="w-8 h-8 text-white fill-white" />
          <span className="text-2xl font-serif font-bold tracking-tighter text-white">CINEVERSE</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/60">
          <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
          <Link to="/tv-shows" className="hover:text-white transition-colors">TV Shows</Link>
          <Link to="/new-popular" className="hover:text-white transition-colors">New & Popular</Link>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <form onSubmit={handleSubmit} className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles..." 
            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:border-white/20 transition-all w-64"
          />
        </form>
        <Bell className="w-5 h-5 text-white/60 cursor-pointer hover:text-white transition-colors" />
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 cursor-pointer" />
      </div>
    </motion.nav>
  );
};
