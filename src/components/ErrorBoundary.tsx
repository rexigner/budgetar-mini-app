import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
          <div className="card max-w-md text-center">
            <h2 className="text-lg font-bold text-red-600">Что-то пошло не так</h2>
            <p className="text-sm text-muted mt-2">
              {this.state.error?.message || "Неизвестная ошибка"}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 btn bg-green-600 text-white"
            >
            Перезагрузить
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}