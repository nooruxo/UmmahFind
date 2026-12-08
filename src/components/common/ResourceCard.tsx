import React from 'react';
import {ArrowUpRight, Bookmark, BookmarkCheck, Building2, MapPin} from 'lucide-react';
import {Resource} from '../../types/resource';
import {useAppState} from '../../contexts/AppStateContext';
import {useAuth} from '../../hooks/useAuth';
import {formatDisplayDate, formatVerificationLabel} from '../../utils/formatters';

interface ResourceCardProps {
  resource: Resource;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({resource}) => {
  const {openResourceDrawer, isResourceSaved, toggleSaveResource, savingIds} = useAppState();
  const {user} = useAuth();

  const saved = isResourceSaved(resource.id);
  const busy = Boolean(savingIds[resource.id]);

  const handleBookmarkClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      openResourceDrawer(resource);
      return;
    }
    await toggleSaveResource(resource);
  };

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-[#DCE5E0] bg-white p-5 transition-colors duration-150 hover:border-[#065F46]/45">
      <div>
        {/* Clean unboxed typographic metadata (zero-pill discipline) */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5D66]">
            <span className="font-semibold text-[#065F46]">{resource.category}</span>
            <span aria-hidden="true">·</span>
            <span>{formatVerificationLabel(resource.verification.verificationStatus)}</span>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={(e) => void handleBookmarkClick(e)}
            aria-label={saved ? `Remove ${resource.title} from saved` : `Save ${resource.title}`}
            className={`-mr-2 -mt-2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors cursor-pointer shrink-0 ${
              saved
                ? 'text-[#065F46] hover:bg-[#EDF3EF]'
                : 'text-[#4A5D66] hover:bg-[#F5F8F6] hover:text-[#14212B]'
            }`}
          >
            {saved ? (
              <BookmarkCheck className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Bookmark className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-[#14212B] leading-snug">
          {resource.title}
        </h3>

        <p className="mt-2 text-sm text-[#4A5D66] leading-relaxed line-clamp-3">
          {resource.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#EDF3EF] space-y-3">
        <div className="space-y-1.5 text-xs text-[#4A5D66]">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#065F46] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {resource.city}, {resource.province}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-[#065F46] shrink-0" aria-hidden="true" />
            <span className="truncate">{resource.sourceOrganization}</span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-xs text-[#4A5D66] tabular-nums">
            Updated {formatDisplayDate(resource.updatedAt)}
          </span>
          <button
            type="button"
            onClick={() => openResourceDrawer(resource)}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#065F46] hover:bg-[#EDF3EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
