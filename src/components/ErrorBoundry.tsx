import React, { type ErrorInfo, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  errorMessage: string;
};

export default class ErrorBoundary extends React.Component<
  Props,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, errorInfo);

    this.setState({
      errorMessage: error.message,
      hasError: true,
    });
  }

  render(): ReactNode {
    return this.state.hasError ? (
      <h1>{this.state.errorMessage}</h1>
    ) : (
      this.props.children
    );
  }
}
