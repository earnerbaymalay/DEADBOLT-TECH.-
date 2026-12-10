import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="w-full max-w-2xl mx-auto my-12 p-6 bg-[#141A24] border border-[#243042] text-center space-y-3">
            <div className="font-mono text-xs text-[#06B6D4] uppercase tracking-[0.12em]">
              Display Fallback Active
            </div>
            <p className="font-sans text-sm text-[#8C9BB0]">
              A module encountered an unexpected rendering error. Reload or switch tabs to recover.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              Retry View
            </button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
