import {BenefitsSupportCategory, ResidencyCategory, Resource, ResourceType} from '../types/resource';

export interface SearchFilters {
  query: string;
  category: string;
  city: string | null;
  province: string | null;
  resourceType: ResourceType | 'all';
}

export interface BenefitsMatchCriteria {
  residency: ResidencyCategory | '';
  province: string;
  supportCategory: BenefitsSupportCategory | '';
}

export function filterResources(resources: Resource[], filters: SearchFilters): Resource[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return resources.filter((item) => {
    if (filters.category && filters.category !== 'All Categories') {
      if (item.category.toLowerCase() !== filters.category.toLowerCase()) {
        return false;
      }
    }

    if (filters.resourceType && filters.resourceType !== 'all') {
      if (item.resourceType !== filters.resourceType) {
        return false;
      }
    }

    if (filters.city) {
      if (item.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }
    } else if (filters.province) {
      if (item.province.toLowerCase() !== filters.province.toLowerCase()) {
        return false;
      }
    }

    if (normalizedQuery.length > 0) {
      const searchableFields = [
        item.title,
        item.description,
        item.category,
        item.city,
        item.province,
        item.sourceOrganization,
        item.resourceType.replace('_', ' '),
        ...(item.supportCategories ?? []),
      ]
        .join(' ')
        .toLowerCase();

      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => searchableFields.includes(term));
      if (!matchesAllTerms) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Informational client-side benefits matcher.
 * Never persists residency selections; strictly returns clearly labelled demo matches.
 */
export function matchDemoBenefits(
  resources: Resource[],
  criteria: BenefitsMatchCriteria,
): {exactMatches: Resource[]; nationwideFallback: Resource[]} {
  const eligiblePool = resources.filter(
    (item) =>
      item.resourceType === ResourceType.BENEFIT ||
      item.resourceType === ResourceType.FREE_RESOURCE ||
      item.resourceType === ResourceType.COMMUNITY_SERVICE,
  );

  const exactMatches = eligiblePool.filter((item) => {
    const matchesProvince =
      !criteria.province || item.province.toLowerCase() === criteria.province.toLowerCase();
    const matchesSupport =
      !criteria.supportCategory ||
      Boolean(item.supportCategories?.includes(criteria.supportCategory));
    const matchesResidency =
      !criteria.residency ||
      !item.residencyRelevance ||
      item.residencyRelevance.includes(criteria.residency);

    return matchesProvince && matchesSupport && matchesResidency;
  });

  if (exactMatches.length > 0) {
    return {exactMatches, nationwideFallback: []};
  }

  // Fallback to matching support category / residency across Canada so visitors
  // in provinces with fewer Stage One demo items still see relevant sample templates.
  const nationwideFallback = eligiblePool.filter((item) => {
    const matchesSupport =
      !criteria.supportCategory ||
      Boolean(item.supportCategories?.includes(criteria.supportCategory));
    const matchesResidency =
      !criteria.residency ||
      !item.residencyRelevance ||
      item.residencyRelevance.includes(criteria.residency);

    return matchesSupport && matchesResidency;
  });

  return {exactMatches: [], nationwideFallback};
}
