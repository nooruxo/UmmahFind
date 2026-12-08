import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, Compass} from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 text-center space-y-6">
      <p className="text-sm font-semibold text-[#065F46] tabular-nums">404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[#4A5D66] leading-relaxed">
        The community page you are looking for does not exist or may have moved. Return to the
        homepage or explore available Stage One demonstration resources.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Link>
        <Link
          to="/explore"
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#DCE5E0] bg-white px-5 py-2.5 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF] transition-colors"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          Explore Resources
        </Link>
      </div>
    </div>
  );
};
