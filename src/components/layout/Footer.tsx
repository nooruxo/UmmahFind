import React from 'react';
import {Link} from 'react-router-dom';
import {BRAND} from '../../config/brand';
import {FOOTER_LEGAL_LINKS, FOOTER_PRIMARY_LINKS, SERVICE_PILLARS} from '../../config/navigation';
import {BrandMark} from '../common/BrandMark';
import {PWAInstallButton} from '../common/PWAInstallButton';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#102E2A] text-[#F5F8F6] border-t border-[#D4AF67]/25">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center rounded-lg">
              <BrandMark inverted />
            </Link>
            <p className="max-w-md text-sm text-[#D1DFD9] leading-relaxed">
              {BRAND.tagline}. Connecting Muslims and neighbours across Canada with public
              benefits, free community support, prayer spaces, and local services.
            </p>
            <div className="pt-1">
              <PWAInstallButton inverted />
            </div>
          </div>

          {/* Directories */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[#D4AF67]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D1DFD9]">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    to={pillar.route}
                    className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                  >
                    {pillar.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Contribute */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[#D4AF67]">
              Platform & Community
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D1DFD9]">
              {FOOTER_PRIMARY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Trust */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[#D4AF67]">
              Trust & Policies
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D1DFD9]">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Independence Disclaimer */}
        <div className="mt-10 border-t border-[#F5F8F6]/15 pt-8 space-y-4">
          <p className="text-xs sm:text-sm text-[#D1DFD9] leading-relaxed max-w-4xl">
            {BRAND.footerDisclaimer}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A5BDB4]">
            <p className="tabular-nums">
              © {year} {BRAND.name}. Independent Canadian community platform.
            </p>
            <p>Public benefits and support resources are open to everyone across Canada.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
