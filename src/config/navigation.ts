export interface NavItem {
  label: string;
  path: string;
}

export interface ServicePillarConfig {
  id: 'benefits' | 'prayer-spaces' | 'businesses' | 'community';
  title: string;
  shortLabel: string;
  description: string;
  route: string;
  iconName: 'HandHeart' | 'MapPin' | 'Store' | 'Users';
  stageTwoSummary: string;
  plannedHighlights: string[];
}

export interface MobileTabConfig {
  id: 'home' | 'explore' | 'contribute' | 'saved' | 'profile';
  label: string;
  path: string;
  iconName: 'Home' | 'Compass' | 'PlusCircle' | 'Bookmark' | 'User';
}

export const DESKTOP_NAV_ITEMS: NavItem[] = [
  {label: 'Home', path: '/'},
  {label: 'Benefits & Support', path: '/benefits'},
  {label: 'Prayer Spaces', path: '/prayer-spaces'},
  {label: 'Business Finder', path: '/businesses'},
  {label: 'Community', path: '/community'},
];

export const MOBILE_NAV_TABS: MobileTabConfig[] = [
  {id: 'home', label: 'Home', path: '/', iconName: 'Home'},
  {id: 'explore', label: 'Explore', path: '/explore', iconName: 'Compass'},
  {id: 'contribute', label: 'Contribute', path: '/contribute', iconName: 'PlusCircle'},
  {id: 'saved', label: 'Saved', path: '/saved', iconName: 'Bookmark'},
  {id: 'profile', label: 'Profile', path: '/profile', iconName: 'User'},
];

export const SERVICE_PILLARS: ServicePillarConfig[] = [
  {
    id: 'benefits',
    title: 'Benefits & Free Resources',
    shortLabel: 'Benefits & Support',
    description:
      'Discover government benefits, food banks, free training, newcomer services, housing support and community assistance.',
    route: '/benefits',
    iconName: 'HandHeart',
    stageTwoSummary:
      'In Stage Two, this directory will host verified federal, provincial, and municipal support guides alongside community food banks, settlement agencies, and free training resources open to every resident of Canada.',
    plannedHighlights: [
      'Verified public benefit summaries with direct official government links',
      'Province-by-province housing, family, and newcomer support pathways',
      'Community-curated food banks, legal clinics, and free skills programs',
    ],
  },
  {
    id: 'prayer-spaces',
    title: 'Mosque & Musalla Finder',
    shortLabel: 'Prayer Spaces',
    description:
      'Find mosques, public prayer spaces, facilities and accessibility information.',
    route: '/prayer-spaces',
    iconName: 'MapPin',
    stageTwoSummary:
      'In Stage Two, visitors will be able to browse verified mosques, campus musallas, and hospital or airport prayer rooms with detailed accessibility, wudu, and women’s prayer space information.',
    plannedHighlights: [
      'Accessibility notes including step-free entrances and elevator access',
      'Wudu facilities, sisters’ spaces, and Jumu’ah schedule metadata',
      'Verified campus, transit, and civic musalla locations across Canadian cities',
    ],
  },
  {
    id: 'businesses',
    title: 'Business & Services Finder',
    shortLabel: 'Business Finder',
    description:
      'Discover local businesses, halal food establishments, shops and professional services.',
    route: '/businesses',
    iconName: 'Store',
    stageTwoSummary:
      'In Stage Two, this directory will connect residents with local halal grocers, family restaurants, modest apparel shops, and community professionals across Canada.',
    plannedHighlights: [
      'Clear halal certification disclosure and neighbourhood listings',
      'Local trades, healthcare, legal, and financial professionals',
      'Owner-verified hours and transparent community update trails',
    ],
  },
  {
    id: 'community',
    title: 'Community Contributions',
    shortLabel: 'Community',
    description:
      'Help your community by suggesting new resources, adding missing information and reporting inaccurate listings.',
    route: '/community',
    iconName: 'Users',
    stageTwoSummary:
      'In Stage Two, community members will be able to submit new public resources, flag outdated hours or addresses, and follow a transparent human review queue before listings are published.',
    plannedHighlights: [
      'Structured resource suggestion workflow with source URL checks',
      'Inaccurate listing and closure reporting with human review',
      'Public audit history ensuring verified records are never silently overwritten',
    ],
  },
];

export const FOOTER_PRIMARY_LINKS: NavItem[] = [
  {label: 'About Us', path: '/community#about'},
  {label: 'Contact', path: '/community#contact'},
  {label: 'Submit a Resource', path: '/contribute?mode=submit'},
  {label: 'Report Incorrect Information', path: '/contribute?mode=report'},
];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  {label: 'Privacy Policy', path: '/community#privacy'},
  {label: 'Terms of Use', path: '/community#terms'},
  {label: 'Information Disclaimer', path: '/community#disclaimer'},
];
