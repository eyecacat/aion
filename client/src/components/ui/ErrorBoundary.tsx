import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-aion-void flex items-center justify-center p-4">
          <div className="bg-white/5 border border-red-500/30 rounded-2xl p-8 max-w-lg w-full text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Bir şeyler ters gitti!</h2>
            <p className="text-white/70 mb-6">Uygulama çalışırken beklenmedik bir hata oluştu.</p>
            <div className="bg-black/50 rounded-lg p-4 text-left overflow-auto max-h-48 mb-6">
              <code className="text-red-400 text-sm font-mono break-words">
                {this.state.error?.message || 'Bilinmeyen Hata'}
              </code>
            </div>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-aion-violet hover:bg-aion-purple text-white px-6 py-3 rounded-xl font-medium transition-colors w-full"
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
