import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronDown, Info, Lock, RotateCcw, Search} from 'lucide-react';
import {BRAND} from '../../config/brand';
import {BENEFITS_SUPPORT_CATEGORIES, RESIDENCY_CATEGORIES} from '../../data/categories';
import {CANADIAN_PROVINCES} from '../../data/locations';
import {DEMO_RESOURCES} from '../../data/demoResources';
import {BenefitsSupportCategory, ResidencyCategory, Resource} from '../../types/resource';
import {matchDemoBenefits} from '../../utils/search';
import {Button} from '../common/Button';
import {ResourceCard} from '../common/ResourceCard';
import {SectionHeading} from '../common/SectionHeading';

/**
 * PRIVACY INVARIANT:
 * Residency / immigration selections are sensitive personal information.
 * They remain strictly in ephemeral React state inside this component and are
 * NEVER persisted to Firestore, localStorage, sessionStorage, URLs, or analytics.
 */
export const BenefitsDiscovery: React.FC = () => {
  const [residency, setResidency] = useState<ResidencyCategory | ''>('');
  const [province, setProvince] = useState<string>('');
  const [supportCategory, setSupportCategory] = useState<BenefitsSupportCategory | ''>('');
  const [submitted, setSubmitted] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [matchedResources, setMatchedResources] = useState<Resource[]>([]);
  const [usedNationwideFallback, setUsedNationwideFallback] = useState(false);

  const handleFindResources = (e: React.FormEvent) => {
    e.preventDefault();
    setIsMatching(true);

    window.setTimeout(() => {
      const {exactMatches, nationwideFallback} = matchDemoBenefits(DEMO_RESOURCES, {
        residency,
        province,
        supportCategory,
      });

      if (exactMatches.length > 0) {
        setMatchedResources(exactMatches);
        setUsedNationwideFallback(false);
      } else {
        setMatchedResources(nationwideFallback);
        setUsedNationwideFallback(true);
      }
      setSubmitted(true);
      setIsMatching(false);
    }, 150);
  };

  const handleReset = () => {
    setResidency('');
    setProvince('');
    setSupportCategory('');
    setSubmitted(false);
    setMatchedResources([]);
    setUsedNationwideFallback(false);
  };

  return (
    <section aria-labelledby="benefits-discovery-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 lg:p-10">
          <SectionHeading
            id="benefits-discovery-heading"
            title={BRAND.benefitsHeading}
            subtitle="Explore informational sample support pathways tailored to your province and needs. Public benefits information is open to everyone in Canada."
          />

          <form onSubmit={handleFindResources} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Immigration / Residency Category */}
              <div className="space-y-1.5">
                <label
                  htmlFor="benefits-residency"
                  className="block text-sm font-medium text-[#14212B]"
                >
                  Immigration / Residency Category
                </label>
                <div className="relative">
                  <select
                    id="benefits-residency"
                    value={residency}
                    onChange={(e) => setResidency(e.target.value as ResidencyCategory | '')}
                    className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 pr-9 text-sm text-[#14212B] transition-colors hover:border-[#065F46]/40 focus:border-[#065F46] focus:bg-white cursor-pointer"
                  >
                    <option value="">Select category (optional)</option>
                    {RESIDENCY_CATEGORIES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Province / Territory */}
              <div className="space-y-1.5">
                <label
                  htmlFor="benefits-province"
                  className="block text-sm font-medium text-[#14212B]"
                >
                  Province or Territory
                </label>
                <div className="relative">
                  <select
                    id="benefits-province"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 pr-9 text-sm text-[#14212B] transition-colors hover:border-[#065F46]/40 focus:border-[#065F46] focus:bg-white cursor-pointer"
                  >
                    <option value="">All provinces & territories</option>
                    {CANADIAN_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Support Category */}
              <div className="space-y-1.5">
                <label
                  htmlFor="benefits-support"
                  className="block text-sm font-medium text-[#14212B]"
                >
                  Support Category
                </label>
                <div className="relative">
                  <select
                    id="benefits-support"
                    value={supportCategory}
                    onChange={(e) =>
                      setSupportCategory(e.target.value as BenefitsSupportCategory | '')
                    }
                    className="min-h-[44px] w-full appearance-none rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 pr-9 text-sm text-[#14212B] transition-colors hover:border-[#065F46]/40 focus:border-[#065F46] focus:bg-white cursor-pointer"
                  >
                    <option value="">All support categories</option>
                    {BENEFITS_SUPPORT_CATEGORIES.map((support) => (
                      <option key={support} value={support}>
                        {support}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5D66]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" loading={isMatching}>
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Find Resources
                </Button>
                {(residency || province || supportCategory || submitted) && (
                  <Button type="button" variant="secondary" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset
                  </Button>
                )}
              </div>

              <p className="inline-flex items-center gap-2 text-xs text-[#4A5D66]">
                <Lock className="h-3.5 w-3.5 text-[#065F46] shrink-0" aria-hidden="true" />
                <span>
                  Privacy first: selections stay in temporary browser memory only and are never
                  saved.
                </span>
              </p>
            </div>

            {/* Required Informational Disclaimer */}
            <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A5D66]">
              <Info className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{BRAND.benefitsDisclaimer}</p>
            </div>
          </form>

          {/* Informational Demo Results */}
          {submitted && (
            <div className="mt-8 border-t border-[#DCE5E0] pt-8 space-y-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-[#14212B]">
                    Sample Informational Matches ({matchedResources.length})
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5D66] mt-1">
                    {usedNationwideFallback && province
                      ? `No Stage One demo listings are indexed specifically for ${province} yet. Showing matching sample resources across Canada for demonstration.`
                      : 'Showing clearly labelled Stage One demonstration listings matching your selections.'}
                  </p>
                </div>
                <Link
                  to="/explore"
                  className="text-sm font-semibold text-[#065F46] hover:underline whitespace-nowrap shrink-0"
                >
                  Open full Explore directory
                </Link>
              </div>

              {matchedResources.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {matchedResources.slice(0, 6).map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#4A5D66]">
                  No demonstration entries matched that exact combination. Try clearing one filter
                  to view broader sample resources.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
