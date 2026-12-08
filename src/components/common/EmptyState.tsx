import React from 'react';
import {SearchX} from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({title, description, icon, action}) => {
  return (
    <div className="rounded-xl border border-[#DCE5E0] bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F8F6] text-[#065F46]">
        {icon ?? <SearchX className="h-6 w-6" aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-semibold text-[#14212B]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#4A5D66] leading-relaxed">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
};
