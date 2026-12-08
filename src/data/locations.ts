export const CANADIAN_PROVINCES: string[] = [
  'Ontario',
  'Quebec',
  'British Columbia',
  'Alberta',
  'Manitoba',
  'Saskatchewan',
  'Nova Scotia',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Prince Edward Island',
  'Yukon',
  'Northwest Territories',
  'Nunavut',
];

export interface LocationOption {
  id: string;
  label: string;
  city: string | null;
  province: string | null;
}

export const LOCATION_OPTIONS: LocationOption[] = [
  {id: 'all-canada', label: 'All Canada', city: null, province: null},
  {id: 'toronto-on', label: 'Toronto, ON', city: 'Toronto', province: 'Ontario'},
  {id: 'montreal-qc', label: 'Montreal, QC', city: 'Montreal', province: 'Quebec'},
  {id: 'vancouver-bc', label: 'Vancouver, BC', city: 'Vancouver', province: 'British Columbia'},
  {id: 'calgary-ab', label: 'Calgary, AB', city: 'Calgary', province: 'Alberta'},
  {id: 'ottawa-on', label: 'Ottawa, ON', city: 'Ottawa', province: 'Ontario'},
  {id: 'edmonton-ab', label: 'Edmonton, AB', city: 'Edmonton', province: 'Alberta'},
  {id: 'winnipeg-mb', label: 'Winnipeg, MB', city: 'Winnipeg', province: 'Manitoba'},
  {id: 'halifax-ns', label: 'Halifax, NS', city: 'Halifax', province: 'Nova Scotia'},
];
