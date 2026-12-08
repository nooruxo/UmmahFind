import React from 'react';
import {BRAND} from '../../config/brand';
import {SearchBar} from './SearchBar';

export const HeroSection: React.FC = () => {
  return (
    <section
      aria-labelledby="hero-headline"
      className="border-b border-[#DCE5E0] bg-[#F5F8F6] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Left Column: Core Proposition + Universal Search */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#065F46]">
                {BRAND.name} · {BRAND.regionLabel}
              </p>
              <h1
                id="hero-headline"
                className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-tight text-[#14212B] leading-[1.12]"
              >
                {BRAND.heroHeadline}
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-[#4A5D66] leading-relaxed">
                {BRAND.heroSupportingText}
              </p>
            </div>

            <SearchBar />
          </div>

          {/* Right Column: Original Warm Architectural Editorial Illustration */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="relative flex-1 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#102E2A] min-h-[240px] sm:min-h-[300px] lg:min-h-0">
              <img
                src={BRAND.assets.heroCityscape}
                alt={BRAND.assets.heroCityscapeAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102E2A]/85 via-[#102E2A]/45 to-transparent px-4 py-3 text-xs text-[#F5F8F6]">
                Original architectural editorial illustration representing Canadian community spaces.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
