import React from 'react';
import {Link} from 'react-router-dom';
import {Flag, PlusCircle} from 'lucide-react';
import {BRAND} from '../config/brand';
import {SERVICE_PILLARS} from '../config/navigation';
import {DEMO_RESOURCES} from '../data/demoResources';
import {ResourceType} from '../types/resource';
import {ServicePlaceholderView} from '../components/common/ServicePlaceholderView';

export const CommunityPage: React.FC = () => {
  const pillar = SERVICE_PILLARS.find((p) => p.id === 'community')!;
  const preview = DEMO_RESOURCES.filter(
    (r) => r.resourceType === ResourceType.COMMUNITY_SERVICE,
  ).slice(0, 3);

  return (
    <ServicePlaceholderView
      pillar={pillar}
      previewResources={preview}
      extraContent={
        <div className="space-y-6 pt-4">
          {/* Action Links to Contribution Placeholders */}
          <div className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold text-[#14212B]">Participate in Community Accuracy</h2>
              <p className="text-sm text-[#4A5D66]">
                Preview our upcoming Stage Two submission and reporting interfaces.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contribute?mode=submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#065F46] px-4 py-2 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A]"
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                Submit a Resource
              </Link>
              <Link
                to="/contribute?mode=report"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-4 py-2 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF]"
              >
                <Flag className="h-4 w-4" aria-hidden="true" />
                Report Incorrect Information
              </Link>
            </div>
          </div>

          {/* Anchored Trust, Policy & Legal Sections linked from Footer */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section
              id="about"
              className="scroll-mt-24 rounded-xl border border-[#DCE5E0] bg-white p-6 space-y-2.5"
            >
              <h2 className="text-xl font-semibold text-[#14212B]">About {BRAND.name}</h2>
              <p className="text-sm text-[#4A5D66] leading-relaxed">
                {BRAND.name} is an independent Canadian community information initiative designed to
                connect Muslims and all Canadian residents with public benefits, free support
                programs, prayer spaces, and local services in one welcoming, mobile-friendly place.
              </p>
            </section>

            <section
              id="contact"
              className="scroll-mt-24 rounded-xl border border-[#DCE5E0] bg-white p-6 space-y-2.5"
            >
              <h2 className="text-xl font-semibold text-[#14212B]">Contact</h2>
              <p className="text-sm text-[#4A5D66] leading-relaxed">
                For community partnerships, verification feedback, or accessibility inquiries during
                Stage One evaluation, reach our editorial team at{' '}
                <span className="font-medium text-[#14212B]">{BRAND.contactEmail}</span>.
              </p>
            </section>

            <section
              id="privacy"
              className="scroll-mt-24 rounded-xl border border-[#DCE5E0] bg-white p-6 space-y-2.5"
            >
              <h2 className="text-xl font-semibold text-[#14212B]">Privacy Policy</h2>
              <p className="text-sm text-[#4A5D66] leading-relaxed">
                Public browsing requires no account. When you sign in with Google, {BRAND.name}{' '}
                stores only your basic profile metadata (display name, email, avatar URL) and your
                saved resource bookmarks under strict owner-only Firestore security rules. Sensitive
                immigration or residency selections in Benefits Discovery stay strictly in temporary
                browser memory and are never stored or logged.
              </p>
            </section>

            <section
              id="terms"
              className="scroll-mt-24 rounded-xl border border-[#DCE5E0] bg-white p-6 space-y-2.5"
            >
              <h2 className="text-xl font-semibold text-[#14212B]">Terms of Use</h2>
              <p className="text-sm text-[#4A5D66] leading-relaxed">
                Resources listed on {BRAND.name} are provided for general community discovery. Stage
                One displays clearly labelled demonstration data only. Always confirm eligibility,
                deadlines, and program requirements directly with official government agencies or
                local organizations before acting on any listing.
              </p>
            </section>
          </div>

          <section
            id="disclaimer"
            className="scroll-mt-24 rounded-xl border border-[#D4AF67]/50 bg-[#FBF7EE] p-6 space-y-2"
          >
            <h2 className="text-xl font-semibold text-[#14212B]">Information Disclaimer</h2>
            <p className="text-sm text-[#14212B] leading-relaxed">{BRAND.footerDisclaimer}</p>
            <p className="text-sm text-[#4A5D66] leading-relaxed">{BRAND.benefitsDisclaimer}</p>
          </section>
        </div>
      }
    />
  );
};
