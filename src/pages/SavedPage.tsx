import React from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowUpRight,
  Bookmark,
  Compass,
  LogIn,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {DEMO_RESOURCES} from '../data/demoResources';
import {useAuth} from '../hooks/useAuth';
import {useAppState} from '../contexts/AppStateContext';
import {useSavedItems} from '../hooks/useSavedItems';
import {Resource, ResourceStatus, ResourceType} from '../types/resource';
import {VerificationStatus} from '../types/verification';
import {formatDisplayDate, formatResourceTypeLabel} from '../utils/formatters';
import {Button} from '../components/common/Button';
import {EmptyState} from '../components/common/EmptyState';
import {LoadingState} from '../components/common/LoadingState';

export const SavedPage: React.FC = () => {
  const {user, authReady} = useAuth();
  const {openResourceDrawer} = useAppState();
  const {
    savedItems,
    savedLoading,
    savedError,
    savingIds,
    removeSavedById,
    refreshSavedItems,
  } = useSavedItems();

  const handleOpenSavedItem = (resourceId: string, fallback: {
    title: string;
    category: string;
    city: string;
    resourceType: string;
    savedAt: string;
  }) => {
    const matched = DEMO_RESOURCES.find((r) => r.id === resourceId);
    if (matched) {
      openResourceDrawer(matched);
      return;
    }

    const reconstructed: Resource = {
      id: resourceId,
      title: fallback.title,
      description:
        'Saved bookmark from your account. Full resource details are synced with the active directory catalog.',
      category: fallback.category,
      resourceType: (fallback.resourceType as ResourceType) || ResourceType.COMMUNITY_SERVICE,
      province: 'Canada',
      city: fallback.city,
      address: fallback.city,
      officialSourceUrl: null,
      sourceOrganization: 'Saved Community Record',
      createdAt: fallback.savedAt,
      updatedAt: fallback.savedAt,
      status: ResourceStatus.DEMO,
      isDemo: true,
      verification: {
        verificationStatus: VerificationStatus.UNVERIFIED_DEMO,
        lastSuccessfulCheck: null,
        lastHumanVerification: null,
        lastSourceUpdate: null,
        sourceMonitoringEnabled: false,
      },
    };
    openResourceDrawer(reconstructed);
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <LoadingState message="Checking your account session..." rows={3} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DCE5E0] bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4F0] text-[#065F46]">
            <Bookmark className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#14212B]">
              Sign in to view your saved resources
            </h1>
            <p className="mx-auto max-w-md text-sm sm:text-base text-[#4A5D66] leading-relaxed">
              Public resource discovery is always free and open without signing in. Sign in with
              Google to save helpful programs and access them across your devices.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/sign-in?redirect=/saved"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#065F46] px-6 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In with Google
            </Link>
            <Link
              to="/explore"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-6 py-2.5 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF] transition-colors"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#065F46]">Private Account Bookmarks</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
            Saved Resources
          </h1>
          <p className="text-sm text-[#4A5D66] tabular-nums">
            {savedItems.length} {savedItems.length === 1 ? 'resource' : 'resources'} saved in your
            private Firebase account.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          loading={savedLoading}
          onClick={() => void refreshSavedItems()}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Refresh
        </Button>
      </div>

      {savedError && (
        <div
          role="alert"
          className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B] flex items-start gap-3"
        >
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p>{savedError}</p>
            <button
              type="button"
              onClick={() => void refreshSavedItems()}
              className="text-sm font-semibold underline cursor-pointer"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {savedLoading ? (
        <LoadingState message="Loading your saved resources..." rows={3} />
      ) : savedItems.length === 0 ? (
        <EmptyState
          title="No saved resources yet"
          description="Browse benefits, food banks, prayer spaces, or local services and select Save Resource to keep them handy here."
          icon={<Bookmark className="h-6 w-6" aria-hidden="true" />}
          action={
            <Link
              to="/explore"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Resources
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {savedItems.map((item) => {
            const busy = Boolean(savingIds[item.resourceId]);
            return (
              <article
                key={item.resourceId}
                className="rounded-xl border border-[#DCE5E0] bg-white p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5D66]">
                    <span className="font-semibold text-[#065F46]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatResourceTypeLabel(item.resourceType)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Saved {formatDisplayDate(item.savedAt)}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-[#14212B] leading-snug">
                    {item.title}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#4A5D66]">
                    <MapPin className="h-3.5 w-3.5 text-[#065F46]" aria-hidden="true" />
                    <span>{item.city}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenSavedItem(item.resourceId, item)}
                  >
                    View Details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    loading={busy}
                    aria-label={`Remove ${item.title} from saved`}
                    onClick={() => void removeSavedById(item.resourceId)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
