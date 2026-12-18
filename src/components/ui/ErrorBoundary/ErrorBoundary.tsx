"use client";
import * as React from "react";

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: (error: Error, retry: () => void) => React.ReactNode;
  onError?: (error: Error, info: React.ErrorInfo) => void;
}
class Boundary extends React.Component<
  ErrorBoundaryProps,
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    this.props.onError?.(error, info);
  }
  reset = () => this.setState({ error: null });
  render() {
    return this.state.error
      ? this.props.fallback(this.state.error, this.reset)
      : this.props.children;
  }
}
/** Catch rendering errors and provide a retry callback. */
export const ErrorBoundary = React.forwardRef<Boundary, ErrorBoundaryProps>(
  function ErrorBoundary(props, ref) {
    return <Boundary {...props} ref={ref} />;
  },
);
