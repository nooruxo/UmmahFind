import React from 'react';
import {useNavigate} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {QUICK_ACCESS_CATEGORIES} from '../../data/categories';
import {useAppState} from '../../contexts/AppStateContext';
import {SectionHeading} from '../common/SectionHeading';

export const QuickCategories: React.FC = () => {
  const navigate = useNavigate();
  const {selectedLocation} = useAppState();

  const handleSelectCategory = (categoryFilter: string) => {
    const params = new URLSearchParams();
    params.set('category', categoryFilter);
    if (selectedLocation.id !== 'all-canada') {
      params.set('location', selectedLocation.id);
    }
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section
      aria-labelledby="quick-categories-heading"
      className="border-y border-[#DCE5E0] bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="quick-categories-heading"
          title="Quick-Access Categories"
          subtitle="Jump straight to common support topics across Canada."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_ACCESS_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCategory(item.categoryFilter)}
              className="group flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] px-4 py-3 text-left text-sm font-medium text-[#14212B] transition-colors duration-150 hover:border-[#065F46] hover:bg-white hover:text-[#065F46] cursor-pointer"
            >
              <span className="leading-snug">{item.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#4A5D66] shrink-0 transition-colors group-hover:text-[#065F46]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
