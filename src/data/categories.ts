import {BenefitsSupportCategory, ResidencyCategory} from '../types/resource';

export interface QuickCategoryItem {
  id: string;
  label: string;
  searchQuery: string;
  categoryFilter: string;
}

export const HERO_SEARCH_SHORTCUTS: {label: string; query: string; category?: string}[] = [
  {label: 'Government Benefits', query: 'benefits', category: 'Government Benefits'},
  {label: 'Food Banks', query: 'food bank', category: 'Food Banks'},
  {label: 'Mosques', query: 'mosque', category: 'Prayer Spaces'},
  {label: 'Jobs & Training', query: 'training', category: 'Jobs & Training'},
  {label: 'Halal Businesses', query: 'halal', category: 'Halal Businesses'},
  {label: 'New to Canada', query: 'newcomer', category: 'New to Canada'},
];

export const QUICK_ACCESS_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'government-benefits',
    label: 'Government Benefits',
    searchQuery: '',
    categoryFilter: 'Government Benefits',
  },
  {
    id: 'new-to-canada',
    label: 'New to Canada',
    searchQuery: '',
    categoryFilter: 'New to Canada',
  },
  {
    id: 'food-banks',
    label: 'Food Banks',
    searchQuery: '',
    categoryFilter: 'Food Banks',
  },
  {
    id: 'jobs-training',
    label: 'Jobs & Training',
    searchQuery: '',
    categoryFilter: 'Jobs & Training',
  },
  {
    id: 'housing-support',
    label: 'Housing Support',
    searchQuery: '',
    categoryFilter: 'Housing Support',
  },
  {
    id: 'free-courses',
    label: 'Free Courses',
    searchQuery: '',
    categoryFilter: 'Free Courses',
  },
  {
    id: 'family-support',
    label: 'Family Support',
    searchQuery: '',
    categoryFilter: 'Family Support',
  },
  {
    id: 'community-services',
    label: 'Community Services',
    searchQuery: '',
    categoryFilter: 'Community Services',
  },
];

export const ALL_FILTER_CATEGORIES: string[] = [
  'All Categories',
  'Government Benefits',
  'New to Canada',
  'Food Banks',
  'Jobs & Training',
  'Housing Support',
  'Free Courses',
  'Family Support',
  'Community Services',
  'Prayer Spaces',
  'Halal Businesses',
];

export const RESIDENCY_CATEGORIES: ResidencyCategory[] = [
  'Canadian Citizen',
  'Permanent Resident',
  'Work Permit Holder',
  'International Student',
  'Refugee or Protected Person',
  'Other or Not Sure',
];

export const BENEFITS_SUPPORT_CATEGORIES: BenefitsSupportCategory[] = [
  'Financial Assistance',
  'Housing',
  'Food Assistance',
  'Education',
  'Employment',
  'Family Support',
  'Healthcare Information',
  'Newcomer Services',
];
