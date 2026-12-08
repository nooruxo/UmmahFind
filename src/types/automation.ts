/**
 * Future-ready automation data contracts (Stage Two/Three architecture only).
 *
 * CRITICAL GOVERNANCE INVARIANT:
 * Automated extraction or AI-assisted monitoring must NEVER automatically
 * overwrite verified public records. Every ProposedChange must remain in a
 * pending review queue until an authorized human administrator explicitly
 * approves and publishes a new ResourceVersion.
 */

export enum ReviewStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  SUPERSEDED = 'superseded',
}

export enum CheckStatus {
  SUCCESS = 'success',
  CHANGED = 'changed',
  UNREACHABLE = 'unreachable',
  ERROR = 'error',
}

export interface ProposedChange {
  id: string;
  resourceId: string;
  sourceUrl: string;
  detectedAt: string;
  extractedInformation: Record<string, unknown>;
  proposedFields: Record<string, unknown>;
  reviewStatus: ReviewStatus;
}

export interface ResourceVersion {
  id: string;
  resourceId: string;
  versionNumber: number;
  changedFields: string[];
  approvedBy: string;
  approvedAt: string;
  previousVersion: Record<string, unknown> | null;
}

export interface MonitoringLog {
  id: string;
  resourceId: string;
  checkedAt: string;
  checkStatus: CheckStatus;
  errorMessage: string | null;
  sourceResponseStatus: number | null;
}
