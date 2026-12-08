import {ResourceType} from '../types/resource';
import {VerificationStatus} from '../types/verification';

export function formatDisplayDate(isoDate: string | null | undefined): string {
  if (!isoDate) return 'Not yet recorded';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

export function formatVerificationLabel(status: VerificationStatus): string {
  switch (status) {
    case VerificationStatus.UNVERIFIED_DEMO:
      return 'Demo Data (Unverified)';
    case VerificationStatus.PENDING_REVIEW:
      return 'Pending Verification';
    case VerificationStatus.COMMUNITY_SUBMITTED:
      return 'Community Suggested (Unverified)';
    case VerificationStatus.HUMAN_VERIFIED:
      return 'Human Verified';
    case VerificationStatus.NEEDS_UPDATE:
      return 'Review Requested';
    default:
      return 'Unverified';
  }
}

export function formatResourceTypeLabel(type: ResourceType | string): string {
  switch (type) {
    case ResourceType.BENEFIT:
      return 'Public Benefit';
    case ResourceType.FREE_RESOURCE:
      return 'Free Resource';
    case ResourceType.PRAYER_SPACE:
      return 'Prayer Space';
    case ResourceType.BUSINESS:
      return 'Local Business';
    case ResourceType.COMMUNITY_SERVICE:
      return 'Community Service';
    default:
      return 'Community Resource';
  }
}
