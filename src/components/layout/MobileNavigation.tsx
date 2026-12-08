import React from 'react';
import {NavLink} from 'react-router-dom';
import {Bookmark, Compass, Home, PlusCircle, User} from 'lucide-react';
import {MOBILE_NAV_TABS, MobileTabConfig} from '../../config/navigation';

const TAB_ICONS: Record<MobileTabConfig['iconName'], React.ComponentType<{className?: string}>> = {
  Home,
  Compass,
  PlusCircle,
  Bookmark,
  User,
};

export const MobileNavigation: React.FC = () => {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-[#DCE5E0] bg-white/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-16">
        {MOBILE_NAV_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.iconName];
          return (
            <NavLink
              key={tab.id}
              to={tab.path}
              end={tab.path === '/'}
              className={({isActive}) =>
                `flex flex-col items-center justify-center min-h-[48px] px-1 py-1.5 transition-colors duration-150 ${
                  isActive ? 'text-[#065F46]' : 'text-[#4A5D66] hover:text-[#14212B]'
                }`
              }
            >
              {({isActive}) => (
                <>
                  <Icon
                    className={`h-5 w-5 shrink-0 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`mt-1 text-[11px] leading-none whitespace-nowrap ${
                      isActive ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
