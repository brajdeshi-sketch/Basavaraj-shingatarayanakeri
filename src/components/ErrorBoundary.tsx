import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'ಅನಿರೀಕ್ಷಿತ ದೋಷ ಸಂಭವಿಸಿದೆ.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center p-gutter-lg">
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md border border-light-outline-variant/40">
            <div className="flex items-center gap-gutter-md">
              <div className="w-11 h-11 rounded-lg bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  error
                </span>
              </div>
              <div>
                <h1 className="font-headline text-title-lg font-bold text-light-on-surface">
                  ತಾತ್ಕಾಲಿಕ ದೋಷ ಸಂಭವಿಸಿದೆ
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ದಯವಿಟ್ಟು ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ.
                </p>
              </div>
            </div>
            <p className="rounded-lg bg-light-surface-container-low p-gutter-md font-mono text-label-md text-light-on-surface-variant break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              ಮರುಪ್ರಯತ್ನಿಸಿ
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
