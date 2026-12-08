import React from 'react';
import {SERVICE_PILLARS} from '../config/navigation';
import {DEMO_RESOURCES} from '../data/demoResources';
import {ResourceType} from '../types/resource';
import {ServicePlaceholderView} from '../components/common/ServicePlaceholderView';

export const BenefitsPage: React.FC = () => {
  const pillar = SERVICE_PILLARS.find((p) => p.id === 'benefits')!;
  const preview = DEMO_RESOURCES.filter(
    (r) => r.resourceType === ResourceType.BENEFIT || r.resourceType === ResourceType.FREE_RESOURCE,
  ).slice(0, 3);

  return <ServicePlaceholderView pillar={pillar} previewResources={preview} />;
};
