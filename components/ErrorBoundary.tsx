'use client';

import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected salon service error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Atelier ErrorBoundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let friendlyText =
        'Our concierge vault encountered a temporary data permission or connection issue.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.operationType) {
          friendlyText = `Vault security prevented ${parsed.operationType} on ${parsed.path || 'record'}. Please ensure you are signed in with a verified Google account.`;
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-light-surface px-6 py-16">
          <div className="max-w-lg w-full bg-light-surface-container-lowest border border-light-outline-variant p-8 text-center">
            <ShieldAlert className="w-8 h-8 text-light-primary mx-auto mb-4" />
            <h2 className="font-display text-2xl text-light-on-surface mb-2">
              Vault Synchronization Notice
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed mb-6">
              {friendlyText}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                if (typeof window !== 'undefined') window.location.reload();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary text-xs tracking-widest uppercase hover:bg-light-primary-container transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Return to Atelier
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
