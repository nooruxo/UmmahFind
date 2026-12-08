import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({title, subtitle, action, id}) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6 md:mb-8">
      <div className="max-w-2xl">
        <h2
          id={id}
          className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#14212B] leading-snug"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-[#4A5D66] leading-relaxed">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
