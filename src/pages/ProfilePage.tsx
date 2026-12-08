import React from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  Bookmark,
  Calendar,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import {useAuth} from '../hooks/useAuth';
import {useSavedItems} from '../hooks/useSavedItems';
import {formatDisplayDate} from '../utils/formatters';
import {Button} from '../components/common/Button';
import {LoadingState} from '../components/common/LoadingState';
import {PWAInstallButton} from '../components/common/PWAInstallButton';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {user, profile, authReady, authLoading, authError, signOut} = useAuth();
  const {savedItems} = useSavedItems();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <LoadingState message="Loading account details..." rows={2} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DCE5E0] bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4F0] text-[#065F46]">
            <UserIcon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#14212B]">Your Account Profile</h1>
            <p className="mx-auto max-w-md text-sm sm:text-base text-[#4A5D66] leading-relaxed">
              Sign in with Google to manage your private saved resources and sync them across your
              devices. No sensitive immigration or financial data is ever stored in your profile.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/sign-in?redirect=/profile"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#065F46] px-6 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In with Google
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg border border-[#DCE5E0] bg-white px-6 py-2.5 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayName = profile?.displayName ?? user.displayName ?? 'Community Member';
  const email = profile?.email ?? user.email ?? '';
  const photoURL = profile?.photoURL ?? user.photoURL;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      <div className="space-y-1.5">
        <p className="text-sm font-medium text-[#065F46]">Account & Privacy</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
          Profile
        </h1>
      </div>

      {authError && (
        <div
          role="alert"
          className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
        >
          {authError}
        </div>
      )}

      {/* User Summary Card */}
      <section className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 min-w-0">
            {photoURL ? (
              <img
                src={photoURL}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-full border border-[#DCE5E0] object-cover shrink-0"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#065F46] text-xl font-semibold text-[#F5F8F6] shrink-0">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#14212B] truncate">
                {displayName}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[#4A5D66] truncate">
                <Mail className="h-4 w-4 text-[#065F46] shrink-0" aria-hidden="true" />
                <span className="truncate">{email}</span>
              </p>
            </div>
          </div>

          <Button variant="secondary" loading={authLoading} onClick={() => void handleSignOut()}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </Button>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#EDF3EF] pt-6 text-sm">
          <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-4 flex items-center justify-between gap-4">
            <div>
              <dt className="text-xs font-medium text-[#4A5D66]">Saved Resources</dt>
              <dd className="mt-1 text-2xl font-semibold text-[#14212B] tabular-nums">
                {savedItems.length}
              </dd>
            </div>
            <Link
              to="/saved"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white border border-[#DCE5E0] px-3.5 py-2 text-sm font-medium text-[#065F46] hover:bg-[#EDF3EF]"
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              View Saved
            </Link>
          </div>

          <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-4 space-y-1">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-[#4A5D66]">
              <Calendar className="h-3.5 w-3.5 text-[#065F46]" aria-hidden="true" />
              Profile Synced
            </dt>
            <dd className="text-base font-semibold text-[#14212B] tabular-nums">
              {formatDisplayDate(profile?.createdAt)}
            </dd>
            <dd className="text-xs text-[#4A5D66] tabular-nums">
              Last updated {formatDisplayDate(profile?.updatedAt)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Privacy & Device Install Info */}
      <section className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h2 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[#14212B]">
              Private Account Protection
            </h2>
            <p className="text-sm text-[#4A5D66] leading-relaxed">
              Your profile document and saved resources are protected by owner-only Firestore
              Security Rules. Only basic account fields (name, email, avatar, timestamps) and your
              explicitly saved bookmarks are stored—never immigration status or financial details.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <PWAInstallButton />
        </div>
      </section>
    </div>
  );
};
