import { Component } from "react";
import "./ErrorBoundary.css";

/**
 * Top-level error boundary. A render or code-split chunk failure shows a
 * friendly recovery state instead of a blank page. It is keyed by route in
 * App, so navigating to another page resets it automatically.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // Only for diagnostics; never expose internals to visitors.
    console.error("Travel Explorer crashed:", error);
  }

  retry = () => {
    this.setState({ failed: false });
    window.location.reload();
  };

  render() {
    if (this.state.failed) {
      return (
        <section
          className="section error-boundary"
          role="alert"
          aria-labelledby="error-boundary-title"
        >
          <div className="container error-boundary__inner">
            <p className="eyebrow">Something went wrong</p>
            <h1 className="section-title" id="error-boundary-title">
              This page hit a snag
            </h1>
            <p className="section-lead error-boundary__lead">
              The app hit an unexpected error. Reloading usually fixes it, and
              your saved favourites are safe either way.
            </p>
            <button
              type="button"
              className="error-boundary__reload"
              onClick={this.retry}
            >
              Reload the page
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
