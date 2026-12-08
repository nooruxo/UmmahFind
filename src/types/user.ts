import {ResourceType} from './resource';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SavedItem {
  resourceId: string;
  resourceType: ResourceType | string;
  title: string;
  category: string;
  city: string;
  savedAt: string;
}
