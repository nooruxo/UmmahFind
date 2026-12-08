import React from 'react';
import {Link, NavLink} from 'react-router-dom';
import {Bookmark, LogIn, User} from 'lucide-react';
import {DESKTOP_NAV_ITEMS} from '../../config/navigation';
import {useAuth} from '../../hooks/useAuth';
import {useAppState} from '../../contexts/AppStateContext';
import {BrandMark} from '../common/BrandMark';
import {LocationSelector} from '../common/LocationSelector';

export const Header: React.FC = () => {
  const {user, profile, authReady} = useAuth();
  const {selectedLocation, setLocationById, savedItems} = useAppState();

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5E0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clickable Brand Logo */}
        <Link
          to="/"
          aria-label="Go to homepage"
          className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-2"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {DESKTOP_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({isActive}) =>
                `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#065F46] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#065F46]'
                    : 'text-[#4A5D66] hover:text-[#14212B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Location Selector & Sign In / Account */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LocationSelector
            id="header-location-selector"
            value={selectedLocation.id}
            onChange={setLocationById}
            compact
            label="Filter community location"
          />

          {!authReady ? (
            <div
              className="hidden md:block h-10 w-24 rounded-lg bg-[#EDF3EF] animate-pulse"
              aria-hidden="true"
            />
          ) : user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/saved"
                aria-label={`Saved resources (${savedItems.length})`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-3 py-1.5 text-sm font-medium text-[#14212B] hover:bg-[#F5F8F6] transition-colors whitespace-nowrap shrink-0"
              >
                <Bookmark className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
                <span className="tabular-nums">{savedItems.length}</span>
              </Link>
              <Link
                to="/profile"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#065F46] px-3.5 py-1.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors whitespace-nowrap shrink-0"
              >
                {profile?.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-5 w-5 rounded-full object-cover"
                  />
                ) : (
                  <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span className="max-w-[110px] truncate">
                  {profile?.displayName?.split(' ')[0] ?? 'Account'}
                </span>
              </Link>
            </div>
          ) : (
            <Link
              to="/sign-in"
              className="hidden md:inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#065F46] px-4 py-2 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors whitespace-nowrap shrink-0"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Tablet medium nav strip (md to lg) so tablet users get desktop links cleanly */}
      <nav
        aria-label="Tablet navigation"
        className="hidden md:flex lg:hidden items-center justify-center gap-6 border-t border-[#EDF3EF] px-6 py-2 text-sm font-medium"
      >
        {DESKTOP_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({isActive}) =>
              `py-1 whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'text-[#065F46] font-semibold' : 'text-[#4A5D66] hover:text-[#14212B]'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
