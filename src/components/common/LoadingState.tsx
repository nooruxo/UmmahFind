import React from 'react';

interface LoadingStateProps {
  message?: string;
  rows?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading resources...',
  rows = 3,
}) => {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <p className="text-sm text-[#4A5D66]">{message}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({length: rows}).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#DCE5E0] bg-white p-5 space-y-3 animate-pulse"
          >
            <div className="h-3.5 w-1/3 rounded bg-[#E6EFEA]" />
            <div className="h-5 w-4/5 rounded bg-[#DCE5E0]" />
            <div className="space-y-2 pt-1">
              <div className="h-3.5 w-full rounded bg-[#EDF3EF]" />
              <div className="h-3.5 w-5/6 rounded bg-[#EDF3EF]" />
            </div>
            <div className="h-9 w-28 rounded-lg bg-[#E6EFEA] mt-3" />
          </div>
        ))}
      </div>
    </div>
  );
};
