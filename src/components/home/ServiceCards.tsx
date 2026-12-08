import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, HandHeart, MapPin, Store, Users} from 'lucide-react';
import {SERVICE_PILLARS, ServicePillarConfig} from '../../config/navigation';
import {SectionHeading} from '../common/SectionHeading';

const PILLAR_ICONS: Record<
  ServicePillarConfig['iconName'],
  React.ComponentType<{className?: string}>
> = {
  HandHeart,
  MapPin,
  Store,
  Users,
};

export const ServiceCards: React.FC = () => {
  return (
    <section aria-labelledby="services-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          title="Explore Core Community Services"
          subtitle="Four practical directories built to connect residents across Canada with everyday support, prayer spaces, local businesses, and shared community knowledge."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <Link
                key={pillar.id}
                to={pillar.route}
                className="group flex flex-col justify-between rounded-xl border border-[#DCE5E0] bg-white p-6 transition-colors duration-150 hover:border-[#065F46] focus-visible:outline-2"
              >
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EDF4F0] text-[#065F46] transition-colors group-hover:bg-[#065F46] group-hover:text-[#F5F8F6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#14212B] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5D66] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46]">
                  <span>Explore service</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
