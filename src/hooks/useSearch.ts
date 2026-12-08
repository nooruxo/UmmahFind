import {useCallback, useMemo, useState} from 'react';
import {DEMO_RESOURCES} from '../data/demoResources';
import {Resource, ResourceType} from '../types/resource';
import {filterResources, SearchFilters} from '../utils/search';

export interface UseSearchOptions {
  initialQuery?: string;
  initialCategory?: string;
  initialCity?: string | null;
  initialProvince?: string | null;
  initialResourceType?: ResourceType | 'all';
}

export function useSearch(options: UseSearchOptions = {}) {
  const [query, setQuery] = useState(options.initialQuery ?? '');
  const [category, setCategory] = useState(options.initialCategory ?? 'All Categories');
  const [city, setCity] = useState<string | null>(options.initialCity ?? null);
  const [province, setProvince] = useState<string | null>(options.initialProvince ?? null);
  const [resourceType, setResourceType] = useState<ResourceType | 'all'>(
    options.initialResourceType ?? 'all',
  );
  const [isSearching, setIsSearching] = useState(false);

  const filters: SearchFilters = useMemo(
    () => ({
      query,
      category,
      city,
      province,
      resourceType,
    }),
    [query, category, city, province, resourceType],
  );

  const results: Resource[] = useMemo(
    () => filterResources(DEMO_RESOURCES, filters),
    [filters],
  );

  const hasActiveFilters = useMemo(
    () =>
      query.trim().length > 0 ||
      category !== 'All Categories' ||
      city !== null ||
      province !== null ||
      resourceType !== 'all',
    [query, category, city, province, resourceType],
  );

  const runSearchTransition = useCallback((callback: () => void) => {
    setIsSearching(true);
    callback();
    window.setTimeout(() => {
      setIsSearching(false);
    }, 140);
  }, []);

  const clearFilters = useCallback(() => {
    runSearchTransition(() => {
      setQuery('');
      setCategory('All Categories');
      setCity(null);
      setProvince(null);
      setResourceType('all');
    });
  }, [runSearchTransition]);

  return {
    query,
    setQuery,
    category,
    setCategory,
    city,
    setCity,
    province,
    setProvince,
    resourceType,
    setResourceType,
    results,
    totalCount: DEMO_RESOURCES.length,
    hasActiveFilters,
    isSearching,
    runSearchTransition,
    clearFilters,
  };
}
