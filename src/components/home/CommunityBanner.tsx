import React from 'react';
import {Link} from 'react-router-dom';
import {Flag, PlusCircle} from 'lucide-react';
import {BRAND} from '../../config/brand';

export const CommunityBanner: React.FC = () => {
  return (
    <section aria-labelledby="community-banner-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#102E2A] bg-[#102E2A] text-[#F5F8F6]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Copy + Actions */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-[#D4AF67]">Community Stewardship</p>
              <h2
                id="community-banner-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-snug"
              >
                {BRAND.communityBannerHeadline}
              </h2>
              <p className="max-w-xl text-sm sm:text-base text-[#D1DFD9] leading-relaxed">
                {BRAND.communityBannerText}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/contribute?mode=submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F5F8F6] px-5 py-2.5 text-sm font-semibold text-[#102E2A] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                >
                  <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Submit a Resource
                </Link>
                <Link
                  to="/contribute?mode=report"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF67]/50 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#F5F8F6] hover:bg-[#F5F8F6]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Report Incorrect Information
                </Link>
              </div>
            </div>

            {/* Editorial Artwork Panel */}
            <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-0">
              <img
                src={BRAND.assets.communityCourtyard}
                alt={BRAND.assets.communityCourtyardAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#102E2A]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
