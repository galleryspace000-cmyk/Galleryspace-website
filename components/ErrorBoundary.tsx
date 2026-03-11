import React, { ErrorInfo } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  public static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in application UI:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-neutral-200 p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={32} />
            </div>
            
            <h1 className="text-2xl font-serif font-bold text-neutral-900">
              The gallery is currently closed for cleaning.
            </h1>
            
            <p className="text-neutral-500 text-sm">
              We encountered an unexpected visual error. Please refresh the page to return to the exhibition.
            </p>
            
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 flex items-center justify-center gap-2 w-full bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-neutral-800 transition-colors"
            >
              <RefreshCw size={18} />
              Restore Layout
            </button>
            
            <div className="mt-8 text-left bg-neutral-100 p-3 rounded-md overflow-auto max-h-32">
              <p className="text-xs text-red-600 font-mono break-words">
                {this.state.error?.message || 'Unknown Error'}
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
