export enum VerificationStatus {
  UNVERIFIED_DEMO = 'unverified_demo',
  PENDING_REVIEW = 'pending_review',
  COMMUNITY_SUBMITTED = 'community_submitted',
  HUMAN_VERIFIED = 'human_verified',
  NEEDS_UPDATE = 'needs_update',
}

export interface SourceVerificationMetadata {
  verificationStatus: VerificationStatus;
  lastSuccessfulCheck: string | null;
  lastHumanVerification: string | null;
  lastSourceUpdate: string | null;
  sourceMonitoringEnabled: boolean;
}
