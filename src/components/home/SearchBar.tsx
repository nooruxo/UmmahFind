import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Search} from 'lucide-react';
import {HERO_SEARCH_SHORTCUTS} from '../../data/categories';
import {useAppState} from '../../contexts/AppStateContext';
import {LocationSelector} from '../common/LocationSelector';
import {Button} from '../common/Button';

export const SearchBar: React.FC = () => {
  const navigate = useNavigate();
  const {selectedLocation, setLocationById} = useAppState();
  const [query, setQuery] = useState('');

  const submitSearch = (nextQuery: string, category?: string) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (category) params.set('category', category);
    if (selectedLocation.id !== 'all-canada') params.set('location', selectedLocation.id);
    const qs = params.toString();
    navigate(qs ? `/explore?${qs}` : '/explore');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSearch(query);
  };

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleFormSubmit}
        role="search"
        aria-label="Search community resources across Canada"
        className="rounded-xl border border-[#DCE5E0] bg-white p-2 shadow-xs"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="hero-universal-search" className="sr-only">
              Search benefits, food banks, mosques, businesses, or services
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
              aria-hidden="true"
            />
            <input
              id="hero-universal-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search benefits, food banks, mosques, training..."
              className="min-h-[44px] w-full rounded-lg bg-transparent pl-10 pr-3 text-sm sm:text-base text-[#14212B] placeholder:text-[#6B7E87] focus:outline-none"
            />
          </div>

          <div className="sm:w-44 shrink-0">
            <LocationSelector
              id="hero-location-selector"
              value={selectedLocation.id}
              onChange={setLocationById}
              label="Search location"
            />
          </div>

          <Button type="submit" size="md" className="sm:w-auto w-full">
            Search
          </Button>
        </div>
      </form>

      {/* Interactive Suggested Search Shortcuts */}
      <div className="flex flex-wrap items-center gap-2" aria-label="Suggested searches">
        <span className="text-xs font-medium text-[#4A5D66] mr-1">Popular searches:</span>
        {HERO_SEARCH_SHORTCUTS.map((shortcut) => (
          <button
            key={shortcut.label}
            type="button"
            onClick={() => submitSearch(shortcut.query, shortcut.category)}
            className="min-h-[36px] rounded-lg border border-[#DCE5E0] bg-white px-3 py-1.5 text-xs font-medium text-[#14212B] hover:border-[#065F46] hover:text-[#065F46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shortcut.label}
          </button>
        ))}
      </div>
    </div>
  );
};
