import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  Building2,
  Calendar,
  Flag,
  Info,
  LogIn,
  MapPin,
  ShieldAlert,
  X,
} from 'lucide-react';
import {useAppState} from '../../contexts/AppStateContext';
import {useAuth} from '../../hooks/useAuth';
import {BRAND} from '../../config/brand';
import {
  formatDisplayDate,
  formatResourceTypeLabel,
  formatVerificationLabel,
} from '../../utils/formatters';
import {Button} from './Button';

export const ResourceDetailDrawer: React.FC = () => {
  const {
    activeResource,
    closeResourceDrawer,
    isResourceSaved,
    toggleSaveResource,
    savingIds,
    savedError,
    clearSavedError,
  } = useAppState();
  const {user} = useAuth();
  const [showSignInHint, setShowSignInHint] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    setShowSignInHint(false);
    setActionMessage(null);
    clearSavedError();
  }, [activeResource, clearSavedError]);

  useEffect(() => {
    if (!activeResource) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeResourceDrawer();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeResource, closeResourceDrawer]);

  if (!activeResource) return null;

  const saved = isResourceSaved(activeResource.id);
  const isBusy = Boolean(savingIds[activeResource.id]);

  const handleToggleSave = async () => {
    setActionMessage(null);
    if (!user) {
      setShowSignInHint(true);
      return;
    }

    const outcome = await toggleSaveResource(activeResource);
    if (outcome === 'saved') {
      setActionMessage('Saved to your account.');
    } else if (outcome === 'removed') {
      setActionMessage('Removed from your saved resources.');
    } else if (outcome === 'auth_required') {
      setShowSignInHint(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14212B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-resource-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeResourceDrawer();
      }}
    >
      <div className="relative flex h-full w-full max-w-lg flex-col bg-white text-[#14212B] shadow-2xl border-l border-[#DCE5E0]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE5E0] px-5 py-4 sm:px-6">
          <div className="min-w-0 text-xs text-[#4A5D66] flex items-center gap-2 truncate">
            <span className="font-medium text-[#065F46]">{activeResource.category}</span>
            <span aria-hidden="true">·</span>
            <span>{formatResourceTypeLabel(activeResource.resourceType)}</span>
          </div>
          <button
            type="button"
            onClick={closeResourceDrawer}
            aria-label="Close resource details"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#4A5D66] hover:bg-[#F5F8F6] hover:text-[#14212B] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 space-y-6">
          {/* Demo transparency notice */}
          {activeResource.isDemo && (
            <div className="rounded-lg border border-[#D4AF67]/50 bg-[#FBF7EE] p-4 text-xs sm:text-sm text-[#14212B] leading-relaxed flex gap-3">
              <Info className="h-4 w-4 text-[#9A742B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#102E2A]">Stage One Demonstration Listing</p>
                <p className="mt-1 text-[#4A5D66]">
                  This is sample demonstration content for interface preview only. It has not been
                  independently verified and does not link to a live external government or
                  organizational database.
                </p>
              </div>
            </div>
          )}

          <div>
            <h2
              id="drawer-resource-title"
              className="text-xl sm:text-2xl font-semibold text-[#14212B] leading-snug"
            >
              {activeResource.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A5D66] leading-relaxed">
              {activeResource.description}
            </p>
          </div>

          {/* Core structured details */}
          <dl className="divide-y divide-[#EDF3EF] border-y border-[#DCE5E0] text-sm">
            <div className="py-3.5 flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-[#4A5D66]">Location</dt>
                <dd className="mt-0.5 font-medium text-[#14212B]">
                  {activeResource.city}, {activeResource.province}
                </dd>
                <dd className="mt-0.5 text-xs text-[#4A5D66]">{activeResource.address}</dd>
              </div>
            </div>

            <div className="py-3.5 flex items-start gap-3">
              <Building2 className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-[#4A5D66]">Source Organization</dt>
                <dd className="mt-0.5 font-medium text-[#14212B]">
                  {activeResource.sourceOrganization}
                </dd>
                <dd className="mt-1 text-xs text-[#4A5D66]">
                  {activeResource.officialSourceUrl
                    ? activeResource.officialSourceUrl
                    : 'No live external source URL attached in Stage One demo data.'}
                </dd>
              </div>
            </div>

            <div className="py-3.5 flex items-start gap-3">
              <Calendar className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-[#4A5D66]">Last Updated & Verification</dt>
                <dd className="mt-0.5 font-medium text-[#14212B] tabular-nums">
                  Updated {formatDisplayDate(activeResource.updatedAt)}
                </dd>
                <dd className="mt-0.5 text-xs text-[#4A5D66]">
                  Verification status:{' '}
                  <span className="font-medium text-[#14212B]">
                    {formatVerificationLabel(activeResource.verification.verificationStatus)}
                  </span>
                </dd>
                <dd className="mt-0.5 text-xs text-[#4A5D66]">
                  Human verification:{' '}
                  {formatDisplayDate(activeResource.verification.lastHumanVerification)}
                </dd>
              </div>
            </div>
          </dl>

          {activeResource.accessibilityNotes && (
            <div className="space-y-1.5">
              <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[#14212B]">
                Accessibility & Facility Notes
              </h3>
              <p className="text-sm text-[#4A5D66] leading-relaxed">
                {activeResource.accessibilityNotes}
              </p>
            </div>
          )}

          {/* Auth prompt if visitor clicked Save while signed out */}
          {showSignInHint && !user && (
            <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-4 space-y-3">
              <p className="text-sm font-medium text-[#14212B]">
                Sign in to save resources to your account
              </p>
              <p className="text-xs text-[#4A5D66] leading-relaxed">
                Public browsing never requires an account. Sign in with Google to bookmark resources
                and access them from your Saved list across devices.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/sign-in"
                  onClick={closeResourceDrawer}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#065F46] px-4 py-2 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Sign In
                </Link>
                <button
                  type="button"
                  onClick={() => setShowSignInHint(false)}
                  className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#4A5D66] hover:text-[#14212B] cursor-pointer"
                >
                  Continue browsing
                </button>
              </div>
            </div>
          )}

          {/* Feedback messages */}
          {actionMessage && (
            <p role="status" className="text-sm font-medium text-[#065F46]">
              {actionMessage}
            </p>
          )}
          {savedError && (
            <div
              role="alert"
              className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs sm:text-sm text-[#991B1B] flex items-start gap-2"
            >
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{savedError}</span>
            </div>
          )}

          <p className="text-xs text-[#4A5D66] leading-relaxed">{BRAND.benefitsDisclaimer}</p>
        </div>

        {/* Sticky bottom actions */}
        <div className="border-t border-[#DCE5E0] bg-[#F5F8F6] px-5 py-4 sm:px-6 pb-safe flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <Button
            variant={saved ? 'secondary' : 'primary'}
            fullWidth
            loading={isBusy}
            onClick={() => void handleToggleSave()}
          >
            {saved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
                Saved in Account
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                Save Resource
              </>
            )}
          </Button>
          <Link
            to={`/contribute?mode=report&resource=${encodeURIComponent(activeResource.id)}`}
            onClick={closeResourceDrawer}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2.5 text-sm font-medium text-[#4A5D66] hover:text-[#14212B] hover:bg-[#EDF3EF] transition-colors whitespace-nowrap shrink-0"
          >
            <Flag className="h-4 w-4" aria-hidden="true" />
            Report Issue
          </Link>
        </div>
      </div>
    </div>
  );
};
