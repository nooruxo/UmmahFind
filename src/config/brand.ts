export interface BrandColors {
  primaryEmerald: string;
  deepGreen: string;
  mutedGold: string;
  softWhite: string;
  charcoal: string;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  regionLabel: string;
  tagline: string;
  heroHeadline: string;
  heroSupportingText: string;
  communityBannerHeadline: string;
  communityBannerText: string;
  benefitsHeading: string;
  benefitsDisclaimer: string;
  footerDisclaimer: string;
  demoNotice: string;
  contactEmail: string;
  colors: BrandColors;
  assets: {
    heroCityscape: string;
    heroCityscapeAlt: string;
    communityCourtyard: string;
    communityCourtyardAlt: string;
  };
}

export const BRAND: BrandConfig = {
  name: 'UmmahFind',
  shortName: 'UmmahFind',
  regionLabel: 'Across Canada',
  tagline: 'Canadian Muslim Community Information & Resource Discovery',
  heroHeadline: 'Find Support. Discover Opportunities. Connect With Your Community.',
  heroSupportingText:
    'Discover government benefits, free resources, prayer spaces, local businesses and community services across Canada — all in one place.',
  communityBannerHeadline: 'Help Your Community Discover More.',
  communityBannerText:
    'Share useful resources, suggest missing community services, and help keep information accurate for everyone.',
  benefitsHeading: 'Find Support That Fits Your Situation',
  benefitsDisclaimer:
    'Resource matching is informational only. It does not guarantee eligibility or replace official government guidance.',
  footerDisclaimer:
    'UmmahFind is an independent community information platform. It is not affiliated with, endorsed by, or operated by the Government of Canada or any provincial government.',
  demoNotice:
    'Stage One Demonstration Data — Sample listings shown below are illustrative placeholders and have not been independently verified against live government or organizational directories.',
  contactEmail: 'community@ummahfind.example',
  colors: {
    primaryEmerald: '#065F46',
    deepGreen: '#102E2A',
    mutedGold: '#D4AF67',
    softWhite: '#F5F8F6',
    charcoal: '#14212B',
  },
  assets: {
    heroCityscape: '/src/assets/images/hero_canadian_cityscape_1796736483544.jpg',
    heroCityscapeAlt:
      'Original editorial architectural illustration of a welcoming Canadian waterfront skyline with subtle pointed-arch pavilions and evergreens at golden hour.',
    communityCourtyard: '/src/assets/images/community_courtyard_editorial_1796736492155.jpg',
    communityCourtyardAlt:
      'Original editorial architectural illustration of a sunlit Canadian community library courtyard with subtle geometric timber latticework and maple trees.',
  },
};
