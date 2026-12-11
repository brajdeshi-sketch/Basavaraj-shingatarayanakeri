import React, { useState } from 'react';
import { ScreenId } from '../types';
import { useAppData } from '../context/AppDataContext';
import { MENTOR_INFO } from '../data/seedData';

interface AppShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  children: React.ReactNode;
}

const SCREEN_SUBTITLES: Record<ScreenId, string> = {
  home: 'ವಿದ್ಯಾರ್ಥಿಗಳ ಅಧ್ಯಯನ & ಸೇವಾ ಕೇಂದ್ರ',
  notes: 'ಪರೀಕ್ಷಾ ನೋಟ್ಸ್ & PDF ಗ್ರಂಥಾಲಯ',
  tests: 'ದೈನಂದಿನ & ವಾರದ ಪರೀಕ್ಷಾ ಪೋರ್ಟಲ್',
  results: 'ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ & ರ್ಯಾಂಕ್ ಪಟ್ಟಿ',
  services: 'ಎಲ್ಲಾ ಡಿಜಿಟಲ್ & ವಿದ್ಯಾರ್ಥಿ ಸೇವೆಗಳು',
  admin: 'ಅಡ್ಮಿನ್: ನೋಟ್ಸ್ & ಫಲಿತಾಂಶ ಪ್ರಕಟಣೆ',
};

const HELP_MESSAGES: Record<ScreenId, string> = {
  home: `ಸಹಾಯ ಕೇಂದ್ರ: ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ ${MENTOR_INFO.hours} ಲಭ್ಯವಿದೆ.`,
  notes: 'ಎಲ್ಲಾ HSTR ಮತ್ತು FDA/SDA ನೋಟ್ಸ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿದೆ.',
  tests: 'ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ 1 ಅಂಕ. ತಪ್ಪು ಉತ್ತರಕ್ಕೆ ಋಣಾತ್ಮಕ ಅಂಕವಿಲ್ಲ.',
  results: 'ಪ್ರತಿ ಭಾನುವಾರ ಸಂಜೆ ವಾರದ ಪರೀಕ್ಷೆಯ ರ್ಯಾಂಕ್ ಪಟ್ಟಿ ಪ್ರಕಟವಾಗುತ್ತದೆ.',
  services: `ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್: ${MENTOR_INFO.hours} ತೆರೆದಿರುತ್ತದೆ.`,
  admin: 'ಇಲ್ಲಿ ಸೇರಿಸಿದ ನೋಟ್ಸ್ ಮತ್ತು ಫಲಿತಾಂಶಗಳು ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತವೆ.',
};

const NAV_ITEMS: { id: ScreenId; label: string; icon: string }[] = [
  { id: 'home', label: 'ಹೋಮ್', icon: 'home' },
  { id: 'notes', label: 'ನೋಟ್ಸ್', icon: 'auto_stories' },
  { id: 'tests', label: 'ಪರೀಕ್ಷೆ', icon: 'quiz' },
  { id: 'results', label: 'ರ್ಯಾಂಕ್', icon: 'emoji_events' },
  { id: 'services', label: 'ಸೇವೆಗಳು', icon: 'manufacturing' },
];

export function AppShell({ activeScreen, onNavigate, children }: AppShellProps) {
  const { toastMessage, showToast, user, isAdmin, signInWithGoogle, signOut } = useAppData();
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Desktop Top Navigation Bar (Clean 3-zone contract) */}
      <header className="hidden lg:block sticky top-0 z-30 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-lg"
          >
            <span className="w-9 h-9 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                school
              </span>
            </span>
            <span className="font-headline text-headline-md font-bold text-light-on-surface tracking-tight">
              ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 font-label text-label-lg py-1.5 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-light-primary text-light-primary font-semibold'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface hover:border-light-outline-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              aria-current={activeScreen === 'admin' ? 'page' : undefined}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeScreen === 'admin'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                publish
              </span>
              <span>ಅಡ್ಮಿನ್ ಪ್ರಕಟಣೆ</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Top App Header (Matches Stitch 390px shell) */}
      <header className="lg:hidden sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm px-page-margin h-14 flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant/25">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-md min-w-0 text-left"
        >
          <div className="w-10 h-10 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              school
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-lg font-bold text-light-on-surface leading-tight truncate">
              ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate">
              {SCREEN_SUBTITLES[activeScreen]}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            aria-label="ಅಡ್ಮಿನ್ ಪ್ರಕಟಣೆ"
            onClick={() => onNavigate('admin')}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
              activeScreen === 'admin'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              admin_panel_settings
            </span>
          </button>
          <button
            type="button"
            aria-label="ಸಹಾಯ ಮತ್ತು ಮಾಹಿತಿ"
            onClick={() => {
              showToast(HELP_MESSAGES[activeScreen]);
              setHelpOpen(true);
            }}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-150 hover:bg-light-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              support_agent
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin lg:px-6 pt-gutter-lg lg:pt-8 pb-24 lg:pb-12">
        {/* Desktop subtle context bar */}
        <div className="hidden lg:flex items-center justify-between gap-4 mb-6 pb-4 border-b border-light-outline-variant/30">
          <p className="font-label text-body-md text-light-on-surface-variant">
            {SCREEN_SUBTITLES[activeScreen]}
          </p>
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 text-label-md text-light-on-surface-variant">
                <span className="font-medium text-light-on-surface">
                  {user.displayName || user.email}
                  {isAdmin ? ' · ಅಡ್ಮಿನ್' : ''}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1 rounded-full bg-light-surface-container px-3 py-1.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    logout
                  </span>
                  <span>ಲಾಗ್ ಔಟ್</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container px-3.5 py-1.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  login
                </span>
                <span>Google ಲಾಗಿನ್</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container px-3.5 py-1.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                support_agent
              </span>
              <span>ಸಹಾಯ</span>
            </button>
          </div>
        </div>

        {children}
      </main>

      {/* Desktop Quiet Footer */}
      <footer className="hidden lg:block border-t border-light-outline-variant/30 bg-light-surface-container-low/60">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-6 text-body-md text-light-on-surface-variant">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-light-on-surface">ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್</span>
            <span aria-hidden="true">·</span>
            <span>{MENTOR_INFO.name}</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <a href={`tel:${MENTOR_INFO.phone}`} className="hover:text-light-primary transition-colors">
              {MENTOR_INFO.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${MENTOR_INFO.email}`} className="hover:text-light-primary transition-colors">
              {MENTOR_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Support & Account Info Modal */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-modal-title"
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setHelpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 id="help-modal-title" className="font-title text-title-lg font-semibold text-light-on-surface">
                ಸಹಾಯ &amp; ಖಾತೆ ಮಾಹಿತಿ
              </h2>
              <button
                type="button"
                aria-label="ಮುಚ್ಚಿ"
                onClick={() => setHelpOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface">
                {HELP_MESSAGES[activeScreen]}
              </p>
              <div className="pt-gutter-xs border-t border-light-outline-variant/40 flex flex-col gap-1 text-body-md">
                <span className="font-label text-label-md text-light-primary font-semibold">
                  {MENTOR_INFO.role}
                </span>
                <span className="font-title text-title-md font-semibold text-light-on-surface">
                  {MENTOR_INFO.name}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {MENTOR_INFO.phone} · {MENTOR_INFO.email}
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {user ? 'ಲಾಗಿನ್ ಆಗಿರುವ ಖಾತೆ' : 'ಕ್ಲೌಡ್ ಸಿಂಕ್ & ಅಡ್ಮಿನ್'}
                </span>
                <span className="font-title text-body-md font-semibold text-light-on-surface truncate">
                  {user ? user.displayName || user.email : 'ನಿಮ್ಮ ನೋಟ್ಸ್ & ಅಂಕಗಳನ್ನು ಉಳಿಸಿ'}
                </span>
              </div>
              {user ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container text-light-on-surface px-4 py-2 font-label text-label-md hover:bg-light-surface-container-high shrink-0"
                >
                  ಲಾಗ್ ಔಟ್
                </button>
              ) : (
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-md hover:bg-light-primary-container shrink-0"
                >
                  Google ಲಾಗಿನ್
                </button>
              )}
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm">
              <a
                href={`tel:${MENTOR_INFO.phone}`}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg hover:bg-light-primary-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>ಕರೆ ಮಾಡಿ</span>
              </a>
            </footer>
          </div>
        </div>
      )}

      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[380px] rounded-xl bg-light-inverse-surface text-light-inverse-on-surface px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm shadow-lg"
        >
          <span className="font-body text-body-md">{toastMessage}</span>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant/30 px-2 h-16 grid grid-cols-5 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-lg transition-colors duration-150 ${
                isActive
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${isActive ? 'icon-filled' : ''}`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-[11px] font-semibold whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
