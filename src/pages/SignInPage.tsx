import React from 'react';
import {Link, useNavigate, useSearchParams} from 'react-router-dom';
import {ArrowLeft, CheckCircle2, Lock, ShieldAlert} from 'lucide-react';
import {BRAND} from '../config/brand';
import {useAuth} from '../hooks/useAuth';
import {BrandMark} from '../components/common/BrandMark';
import {Button} from '../components/common/Button';

export const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/profile';
  const {user, authReady, authLoading, authError, clearAuthError, signIn} = useAuth();

  const handleGoogleSignIn = async () => {
    clearAuthError();
    const ok = await signIn();
    if (ok) {
      navigate(redirectTarget, {replace: true});
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#065F46] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>

      <div className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-10 space-y-6">
        <div className="space-y-3">
          <BrandMark />
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#14212B]">
            Sign in to {BRAND.name}
          </h1>
          <p className="text-sm text-[#4A5D66] leading-relaxed">
            Save useful community resources to your private account and access them across desktop
            and mobile devices. Public browsing never requires an account.
          </p>
        </div>

        {authError && (
          <div
            role="alert"
            className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B] flex items-start gap-2.5"
          >
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        )}

        {authReady && user ? (
          <div className="rounded-xl border border-[#DCE5E0] bg-[#F5F8F6] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#065F46]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>You are already signed in as {user.displayName ?? user.email}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/saved"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#065F46] px-4 py-2 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A]"
              >
                Go to Saved Resources
              </Link>
              <Link
                to="/profile"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#DCE5E0] bg-white px-4 py-2 text-sm font-medium text-[#14212B] hover:bg-[#EDF3EF]"
              >
                View Profile
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Button
              type="button"
              size="lg"
              fullWidth
              loading={authLoading || !authReady}
              onClick={() => void handleGoogleSignIn()}
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.46-1.69 4.28-5.27 4.28-3.17 0-5.76-2.62-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.1 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.5s4.01 9.3 8.97 9.3c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.48z"
                />
              </svg>
              Continue with Google
            </Button>

            <p className="text-xs text-[#4A5D66] text-center">
              Email/password sign-in may be added in a future release once enabled.
            </p>
          </div>
        )}

        <div className="border-t border-[#EDF3EF] pt-5 flex items-start gap-2.5 text-xs text-[#4A5D66] leading-relaxed">
          <Lock className="h-4 w-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            We store only your basic Google profile details and saved bookmarks. Sensitive
            immigration or residency selections are never stored in your account.
          </span>
        </div>
      </div>
    </div>
  );
};
