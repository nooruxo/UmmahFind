import React from 'react';
import {HeroSection} from '../components/home/HeroSection';
import {ServiceCards} from '../components/home/ServiceCards';
import {QuickCategories} from '../components/home/QuickCategories';
import {BenefitsDiscovery} from '../components/home/BenefitsDiscovery';
import {LatestUpdates} from '../components/home/LatestUpdates';
import {CommunityBanner} from '../components/home/CommunityBanner';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ServiceCards />
      <QuickCategories />
      <BenefitsDiscovery />
      <LatestUpdates />
      <CommunityBanner />
    </>
  );
};
