import React from 'react';
import {ChevronDown, MapPin} from 'lucide-react';
import {LOCATION_OPTIONS} from '../../data/locations';

interface LocationSelectorProps {
  value: string;
  onChange: (locationId: string) => void;
  id?: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  value,
  onChange,
  id = 'location-selector',
  label = 'Select Canadian location',
  compact = false,
  className = '',
}) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <MapPin
        className="pointer-events-none absolute left-3 h-4 w-4 text-[#065F46] shrink-0"
        aria-hidden="true"
      />
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={`appearance-none rounded-lg border border-[#DCE5E0] bg-white text-[#14212B] font-medium transition-colors hover:border-[#065F46]/40 focus:border-[#065F46] cursor-pointer pr-8 ${
          compact
            ? 'min-h-[40px] pl-8 text-xs sm:text-sm max-w-[145px] truncate'
            : 'min-h-[44px] w-full pl-9 text-sm'
        }`}
      >
        {LOCATION_OPTIONS.map((loc) => (
          <option key={loc.id} value={loc.id}>
            {loc.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 h-4 w-4 text-[#4A5D66] shrink-0"
        aria-hidden="true"
      />
    </div>
  );
};
