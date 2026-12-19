import React, { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  variant?: 'default' | 'subtle';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'default' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-2 text-xs text-[#5A635B]">
        <Smartphone className="w-3.5 h-3.5 text-[#1F4432]" />
        <span>Installed on this device</span>
      </div>
    );
  }

  const buttonClasses =
    variant === 'default'
      ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1F4432] text-white hover:bg-[#163325] transition-colors whitespace-nowrap shrink-0'
      : 'inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-[#D4DAD0] bg-white text-[#161B17] hover:bg-[#F0F2EE] transition-colors whitespace-nowrap shrink-0';

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button type="button" onClick={handleAction} className={buttonClasses}>
        <Download className="w-4 h-4" />
        <span>{isIOS ? 'Add to iPhone' : isInstallable ? 'Install App' : 'Get iOS & Android App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-[#E2E6DF] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="install-guide-title" className="font-display text-xl font-medium text-[#161B17]">
                  Install Moitalel Flowers
                </h3>
                <p className="mt-1 text-sm text-[#5A635B]">
                  Use it like a native app on iPhone, iPad, or Android with instant home-screen access and offline browsing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5A635B] hover:bg-[#F0F2EE] hover:text-[#161B17] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 border-t border-[#E2E6DF] pt-5 text-sm text-[#161B17]">
              <div>
                <p className="font-medium flex items-center gap-2">
                  <Share className="w-4 h-4 text-[#1F4432]" />
                  iPhone &amp; iPad (Safari)
                </p>
                <ol className="mt-1.5 list-decimal list-inside space-y-1 text-[#5A635B]">
                  <li>Tap the Share button in the Safari toolbar.</li>
                  <li>Scroll down and choose Add to Home Screen.</li>
                  <li>Tap Add to launch Moitalel Flowers full-screen.</li>
                </ol>
              </div>
              <div className="border-t border-[#F0F2EE] pt-4">
                <p className="font-medium flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#1F4432]" />
                  Android (Chrome)
                </p>
                <ol className="mt-1.5 list-decimal list-inside space-y-1 text-[#5A635B]">
                  <li>Tap the menu icon (three dots) in the top right.</li>
                  <li>Select Install app or Add to Home screen.</li>
                </ol>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#161B17] px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline mode — browsing cached catalog</span>
    </div>
  );
};
