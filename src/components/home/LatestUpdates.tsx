import React, {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Info} from 'lucide-react';
import {BRAND} from '../../config/brand';
import {DEMO_RESOURCES} from '../../data/demoResources';
import {useAppState} from '../../contexts/AppStateContext';
import {ResourceCard} from '../common/ResourceCard';
import {SectionHeading} from '../common/SectionHeading';

export const LatestUpdates: React.FC = () => {
  const {selectedLocation} = useAppState();

  const {visibleResources, showingLocationFiltered} = useMemo(() => {
    const sorted = [...DEMO_RESOURCES].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );

    if (selectedLocation.city) {
      const localMatches = sorted.filter(
        (item) => item.city.toLowerCase() === selectedLocation.city?.toLowerCase(),
      );
      if (localMatches.length > 0) {
        return {visibleResources: localMatches.slice(0, 6), showingLocationFiltered: true};
      }
    }

    return {visibleResources: sorted.slice(0, 6), showingLocationFiltered: false};
  }, [selectedLocation]);

  return (
    <section
      aria-labelledby="latest-updates-heading"
      className="border-t border-[#DCE5E0] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="latest-updates-heading"
          title="Recently Added & Updated Resources"
          subtitle={
            showingLocationFiltered
              ? `Showing Stage One demonstration listings for ${selectedLocation.label}.`
              : 'Sample listings across major Canadian cities illustrating how verified updates and source metadata will appear.'
          }
          action={
            <Link
              to="/explore"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065F46] hover:underline whitespace-nowrap"
            >
              Browse all demo resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Transparent Stage One Demo Notice */}
        <div className="mb-6 rounded-xl border border-[#D4AF67]/45 bg-[#FBF7EE] px-4 py-3.5 text-xs sm:text-sm text-[#14212B] flex items-start gap-3">
          <Info className="h-4 w-4 text-[#9A742B] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{BRAND.demoNotice}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </div>
    </section>
  );
};
