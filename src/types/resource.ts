import {SourceVerificationMetadata} from './verification';

export enum ResourceType {
  BENEFIT = 'benefit',
  FREE_RESOURCE = 'free_resource',
  PRAYER_SPACE = 'prayer_space',
  BUSINESS = 'business',
  COMMUNITY_SERVICE = 'community_service',
}

export enum ResourceStatus {
  DEMO = 'demo',
  ACTIVE = 'active',
  UNDER_REVIEW = 'under_review',
  ARCHIVED = 'archived',
}

export type ResidencyCategory =
  | 'Canadian Citizen'
  | 'Permanent Resident'
  | 'Work Permit Holder'
  | 'International Student'
  | 'Refugee or Protected Person'
  | 'Other or Not Sure';

export type BenefitsSupportCategory =
  | 'Financial Assistance'
  | 'Housing'
  | 'Food Assistance'
  | 'Education'
  | 'Employment'
  | 'Family Support'
  | 'Healthcare Information'
  | 'Newcomer Services';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  resourceType: ResourceType;
  province: string;
  city: string;
  address: string;
  officialSourceUrl: string | null;
  sourceOrganization: string;
  createdAt: string;
  updatedAt: string;
  status: ResourceStatus;
  isDemo: boolean;
  verification: SourceVerificationMetadata;
  supportCategories?: BenefitsSupportCategory[];
  residencyRelevance?: ResidencyCategory[];
  accessibilityNotes?: string;
}
