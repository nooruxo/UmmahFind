import React from 'react';
import {SERVICE_PILLARS} from '../config/navigation';
import {DEMO_RESOURCES} from '../data/demoResources';
import {ResourceType} from '../types/resource';
import {ServicePlaceholderView} from '../components/common/ServicePlaceholderView';

export const BusinessesPage: React.FC = () => {
  const pillar = SERVICE_PILLARS.find((p) => p.id === 'businesses')!;
  const preview = DEMO_RESOURCES.filter((r) => r.resourceType === ResourceType.BUSINESS);

  return <ServicePlaceholderView pillar={pillar} previewResources={preview} />;
};
