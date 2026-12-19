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
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Moitalel Flowers UI Error:', error);
  }

  render() {
    if (this.state.hasError) {
      let displayMsg = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message) as { error?: string };
        if (parsed.error) displayMsg = parsed.error;
      } catch {
        // plain string message
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9F7] p-6">
          <div className="max-w-md w-full bg-white border border-[#E2E6DF] rounded-2xl p-8 text-center">
            <h1 className="font-display text-2xl font-medium text-[#161B17]">
              Something interrupted your visit
            </h1>
            <p className="mt-3 text-sm text-[#5A635B] leading-relaxed">{displayMsg}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#1F4432] text-white rounded-lg hover:bg-[#163325] transition-colors"
            >
              Reload Marketplace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
