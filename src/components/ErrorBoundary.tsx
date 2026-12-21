import React, { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    // Log strictly for developer debugging without exposing stack traces in the UI
    console.error('Render boundary caught error:', error.message, info.componentStack);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="my-6 rounded-sm border border-clay/30 bg-clay-soft p-6 text-center">
          <p className="font-mono text-xs text-clay font-medium">Display Interrupted</p>
          <h3 className="font-serif text-xl text-ink mt-1">
            {this.props.fallbackTitle ?? 'This section could not be displayed right now.'}
          </h3>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 px-4 py-2 text-xs font-medium bg-ink text-paper rounded-sm hover:bg-ink/85 transition-colors cursor-pointer"
          >
            Reload Section
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
