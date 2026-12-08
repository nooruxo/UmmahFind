import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {Header} from './Header';
import {Footer} from './Footer';
import {MobileNavigation} from './MobileNavigation';
import {ResourceDetailDrawer} from '../common/ResourceDetailDrawer';
import {OfflineIndicator} from '../common/OfflineIndicator';

export const AppLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8F6] text-[#14212B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#065F46] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1 mb-mobile-nav">
        {children}
      </main>

      <div className="mb-mobile-nav md:mb-0">
        <Footer />
      </div>

      <MobileNavigation />
      <ResourceDetailDrawer />
      <OfflineIndicator />
    </div>
  );
};
