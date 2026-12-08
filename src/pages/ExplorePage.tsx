import React, {useEffect} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ChevronDown, Info, RotateCcw, Search} from 'lucide-react';
import {BRAND} from '../config/brand';
import {ALL_FILTER_CATEGORIES} from '../data/categories';
import {LOCATION_OPTIONS} from '../data/locations';
import {ResourceType} from '../types/resource';
import {useSearch} from '../hooks/useSearch';
import {useAppState} from '../contexts/AppStateContext';
import {Button} from '../components/common/Button';
import {EmptyState} from '../components/common/EmptyState';
import {LoadingState} from '../components/common/LoadingState';
import {ResourceCard} from '../components/common/ResourceCard';

const SERVICE_TYPE_OPTIONS: {value: ResourceType | 'all'; label: string}[] = [
  {value: 'all', label: 'All Service Types'},
  {value: ResourceType.BENEFIT, label: 'Public Benefits'},
  {value: ResourceType.FREE_RESOURCE, label: 'Free Resources'},
  {value: ResourceType.PRAYER_SPACE, label: 'Prayer Spaces'},
  {value: ResourceType.BUSINESS, label: 'Halal Businesses'},
  {value: ResourceType.COMMUNITY_SERVICE, label: 'Community Services'},
];

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {selectedLocation, setLocationById} = useAppState();

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'All Categories';
  const urlLocationId = searchParams.get('location');

  const resolvedLocation =
    (urlLocationId ? LOCATION_OPTIONS.find((l) => l.id === urlLocationId) : selectedLocation) ??
    LOCATION_OPTIONS[0];

  const {
    query,
    setQuery,
    category,
    setCategory,
    setCity,
    setProvince,
    resourceType,
    setResourceType,
    results,
    totalCount,
    hasActiveFilters,
    isSearching,
    runSearchTransition,
    clearFilters,
  } = useSearch({
    initialQuery,
    initialCategory,
    initialCity: resolvedLocation.city,
    initialProvince: resolvedLocation.province,
  });

  // Keep filters synced when header selector or URL params change
  useEffect(() => {
    const loc =
      (urlLocationId ? LOCATION_OPTIONS.find((l) => l.id === urlLocationId) : selectedLocation) ??
      LOCATION_OPTIONS[0];
    setCity(loc.city);
    setProvince(loc.province);
    setQuery(searchParams.get('q') ?? '');
    setCategory(searchParams.get('category') ?? 'All Categories');
  }, [urlLocationId, selectedLocation, searchParams, setCity, setProvince, setQuery, setCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearchTransition(() => {
      const next = new URLSearchParams();
      if (query.trim()) next.set('q', query.trim());
      if (category !== 'All Categories') next.set('category', category);
      if (selectedLocation.id !== 'all-canada') next.set('location', selectedLocation.id);
      setSearchParams(next, {replace: true});
    });
  };

  const handleLocationChange = (nextLocationId: string) => {
    setLocationById(nextLocationId);
    const next = new URLSearchParams(searchParams);
    if (nextLocationId === 'all-canada') {
      next.delete('location');
    } else {
      next.set('location', nextLocationId);
    }
    setSearchParams(next, {replace: true});
  };

  const handleCategoryChange = (nextCategory: string) => {
    runSearchTransition(() => {
      setCategory(nextCategory);
      const next = new URLSearchParams(searchParams);
      if (nextCategory === 'All Categories') {
        next.delete('category');
      } else {
        next.set('category', nextCategory);
      }
      setSearchParams(next, {replace: true});
    });
  };

  const handleClearAll = () => {
    setLocationById('all-canada');
    clearFilters();
    setSearchParams({}, {replace: true});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      {/* Page Header */}
      <div className="max-w-3xl space-y-2">
        <p className="text-sm font-medium text-[#065F46]">Resource Directory</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
          Explore Community Resources
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D66] leading-relaxed">
          Search across demonstration benefits, food banks, prayer spaces, halal businesses, and
          community support services nationwide.
        </p>
      </div>

      {/* Demo Data Transparency Notice */}
      <div className="rounded-xl border border-[#D4AF67]/45 bg-[#FBF7EE] px-4 py-3.5 text-xs sm:text-sm text-[#14212B] flex items-start gap-3">
        <Info className="h-4 w-4 text-[#9A742B] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          {BRAND.demoNotice} Live government databases and external directories are not connected in
          Stage One.
        </p>
      </div>

      {/* Search & Filter Panel */}
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Filter community resources"
        className="rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="explore-search-input" className="sr-only">
              Search resources by title, description, category, or city
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
              aria-hidden="true"
            />
            <input
              id="explore-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, city, organization, or topic..."
              className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] pl-10 pr-4 text-sm text-[#14212B] placeholder:text-[#6B7E87] focus:border-[#065F46] focus:bg-white focus:outline-none"
            />
          </div>

          <Button type="submit">Search</Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Category Filter */}
          <div className="space-y-1">
            <label htmlFor="explore-category-filter" className="block text-xs font-medium text-[#4A5D66]">
              Category
            </label>
            <div className="relative">
              <select
                id="explore-category-filter"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-white px-3.5 pr-9 text-sm text-[#14212B] cursor-pointer"
              >
                {ALL_FILTER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Location Filter */}
          <div className="space-y-1">
            <label htmlFor="explore-location-filter" className="block text-xs font-medium text-[#4A5D66]">
              Canadian Location
            </label>
            <div className="relative">
              <select
                id="explore-location-filter"
                value={selectedLocation.id}
                onChange={(e) => handleLocationChange(e.target.value)}
                className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-white px-3.5 pr-9 text-sm text-[#14212B] cursor-pointer"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Service Type Filter */}
          <div className="space-y-1">
            <label htmlFor="explore-type-filter" className="block text-xs font-medium text-[#4A5D66]">
              Service Type
            </label>
            <div className="relative">
              <select
                id="explore-type-filter"
                value={resourceType}
                onChange={(e) =>
                  runSearchTransition(() => setResourceType(e.target.value as ResourceType | 'all'))
                }
                className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-white px-3.5 pr-9 text-sm text-[#14212B] cursor-pointer"
              >
                {SERVICE_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Result count & clear filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EDF3EF] text-sm">
          <p className="text-[#4A5D66] tabular-nums">
            Showing <strong className="text-[#14212B]">{results.length}</strong> of {totalCount}{' '}
            demonstration resources
          </p>
          {(hasActiveFilters || selectedLocation.id !== 'all-canada') && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#065F46] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear all filters
            </button>
          )}
        </div>
      </form>

      {/* Results Area */}
      {isSearching ? (
        <LoadingState message="Updating matching resources..." rows={3} />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No demonstration resources matched your search"
          description="Try broadening your keywords, switching the location selector to All Canada, or clearing your active filters."
          action={
            <Button variant="secondary" onClick={handleClearAll}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear filters
            </Button>
          }
        />
      )}
    </div>
  );
};
