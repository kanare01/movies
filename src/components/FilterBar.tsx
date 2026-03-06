import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { Movie } from '../types';

export type FilterType = 'recent' | 'popular' | 'genre' | 'year' | 'az';

interface FilterBarProps {
  onFilterChange: (type: FilterType, value: string | null) => void;
  activeFilter: FilterType;
  activeValue: string | null;
}

const GENRES = [
  'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime', 
  'Documentary', 'Drama', 'Family', 'Fantasy', 'Film-Noir', 'Game-Show', 
  'History', 'Horror', 'Music', 'Musical', 'Mystery', 'News', 
  'Reality-TV', 'Romance', 'Sci-Fi', 'Sport', 'Talk-Show', 'Thriller', 
  'War', 'Western'
];

const YEARS = ['2024', '2023', '2022', '2021', '2020', '2010s', '2000s', '90s'];

export const FilterBar = ({ onFilterChange, activeFilter, activeValue }: FilterBarProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleTypeClick = (type: FilterType) => {
    if (activeFilter === type && isExpanded) {
      setIsExpanded(false);
    } else {
      onFilterChange(type, null);
      if (type === 'genre' || type === 'year') {
        setIsExpanded(true);
      } else {
        setIsExpanded(false);
      }
    }
  };

  return (
    <div className="px-8 md:px-16 mb-12">
      <div className="flex flex-wrap items-center gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-2 mr-4 text-white/40">
          <Filter className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Browse By</span>
        </div>

        {(['recent', 'popular', 'genre', 'year', 'az'] as FilterType[]).map((type) => (
          <button
            key={type}
            onClick={() => handleTypeClick(type)}
            className={`
              relative px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all
              ${activeFilter === type 
                ? 'bg-white text-black' 
                : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'}
            `}
          >
            {type.replace('-', ' ')}
            {activeFilter === type && (type === 'genre' || type === 'year') && (
              <ChevronDown className={`inline-block ml-2 w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            )}
          </button>
        ))}

        {activeValue && (
          <button 
            onClick={() => onFilterChange(activeFilter, null)}
            className="ml-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            Clear: {activeValue}
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (activeFilter === 'genre' || activeFilter === 'year') && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {(activeFilter === 'genre' ? GENRES : YEARS).map((item) => (
                <button
                  key={item}
                  onClick={() => onFilterChange(activeFilter, item)}
                  className={`
                    px-4 py-3 rounded-xl text-left text-[11px] font-medium transition-all border
                    ${activeValue === item
                      ? 'bg-white border-white text-black'
                      : 'bg-black/40 border-white/5 text-white/60 hover:border-white/20 hover:text-white'}
                  `}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
