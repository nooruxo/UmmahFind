import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 md:right-auto z-40 flex items-center gap-2.5 rounded-lg border border-[#D4AF67]/60 bg-[#102E2A] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F5F8F6] shadow-md"
    >
      <WifiOff className="h-4 w-4 text-[#D4AF67] shrink-0" aria-hidden="true" />
      <span>Offline mode — public demonstration browsing remains available; account sync pauses until online.</span>
    </div>
  );
};
