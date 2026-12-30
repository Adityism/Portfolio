import { Component, PropsWithChildren, ReactNode } from "react";

type Props = PropsWithChildren<{ fallback: ReactNode }>;

// Keeps a failed 3D scene (e.g. no WebGL) from taking down the whole page.
class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default ErrorBoundary;
