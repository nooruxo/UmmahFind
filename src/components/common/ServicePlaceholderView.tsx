import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, CheckCircle2, Compass, HandHeart, MapPin, Store, Users} from 'lucide-react';
import {ServicePillarConfig} from '../../config/navigation';
import {Resource} from '../../types/resource';
import {ResourceCard} from './ResourceCard';

const ICONS: Record<ServicePillarConfig['iconName'], React.ComponentType<{className?: string}>> = {
  HandHeart,
  MapPin,
  Store,
  Users,
};

interface ServicePlaceholderViewProps {
  pillar: ServicePillarConfig;
  previewResources: Resource[];
  extraContent?: React.ReactNode;
}

export const ServicePlaceholderView: React.FC<ServicePlaceholderViewProps> = ({
  pillar,
  previewResources,
  extraContent,
}) => {
  const Icon = ICONS[pillar.iconName];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-10">
      <div>
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#065F46] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>

      {/* Stage One Route Placeholder Overview */}
      <section className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4F0] text-[#065F46] shrink-0">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#065F46]">
              Stage One Foundation · Stage Two Directory Planned
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
              {pillar.title}
            </h1>
          </div>
        </div>

        <p className="max-w-3xl text-base text-[#4A5D66] leading-relaxed">{pillar.description}</p>

        <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-5 space-y-3">
          <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[#14212B]">
            Stage Two Development Status
          </h2>
          <p className="text-sm text-[#4A5D66] leading-relaxed">{pillar.stageTwoSummary}</p>
          <ul className="space-y-2 pt-1">
            {pillar.plannedHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-[#14212B] leading-relaxed"
              >
                <CheckCircle2 className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/explore"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Search Stage One Demo Listings
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-5 py-2.5 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF] transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </section>

      {/* Relevant Demo Preview */}
      {previewResources.length > 0 && (
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#14212B]">
              Sample Stage One Demonstration Entries
            </h2>
            <p className="text-sm text-[#4A5D66]">
              Illustrative unverified demo records previewing how listings in this pillar will work.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {previewResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
      )}

      {extraContent}
    </div>
  );
};
