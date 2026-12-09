import React from "react";
import { ErrorFallback } from "./ErrorFallback";

interface Props {
  children: React.ReactNode;
  fallback?: (props: FallbackProps) => React.ReactNode;
  onReset?: () => void;
}

interface FallbackProps {
  error: Error;
  resetError: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Поймана ошибка:', error, info);
  }

  handleReset = () => {
    this.props.onReset?.();
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      // Кастомный fallback с возможностью восстановления
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          resetError: this.handleReset,
        });
      }

      // Дефолтный fallback
      return (
        <ErrorFallback message={this.state.error.message} handleReset={this.handleReset} />
      );
    }

    return this.props.children;
  }
}
