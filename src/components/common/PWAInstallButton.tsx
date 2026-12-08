import React, {useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../../hooks/usePWAInstall';
import {BRAND} from '../../config/brand';

interface PWAInstallButtonProps {
  inverted?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({inverted = false}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          inverted
            ? 'border border-[#D4AF67]/40 bg-[#F5F8F6]/10 text-[#F5F8F6] hover:bg-[#F5F8F6]/20'
            : 'border border-[#DCE5E0] bg-white text-[#14212B] hover:bg-[#EDF3EF]'
        }`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            inverted
              ? 'border border-[#D4AF67]/40 bg-[#F5F8F6]/10 text-[#F5F8F6] hover:bg-[#F5F8F6]/20'
              : 'border border-[#DCE5E0] bg-white text-[#14212B] hover:bg-[#EDF3EF]'
          }`}
        >
          <Share className="h-4 w-4 shrink-0" aria-hidden="true" />
          Install on iOS
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14212B]/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#DCE5E0] bg-white p-6 text-left text-[#14212B]">
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-install-title" className="text-lg font-semibold">
                  Install {BRAND.name} on iPhone or iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation instructions"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#4A5D66] hover:bg-[#F5F8F6] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[#4A5D66] leading-relaxed list-decimal pl-5">
                <li>
                  Tap the <strong className="text-[#14212B]">Share</strong> button in your Safari
                  toolbar.
                </li>
                <li>
                  Scroll down and tap <strong className="text-[#14212B]">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-[#14212B]">Add</strong> to open {BRAND.name} like a
                  native app.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-lg bg-[#065F46] px-4 py-2.5 text-sm font-medium text-[#F5F8F6] hover:bg-[#044E3A] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
