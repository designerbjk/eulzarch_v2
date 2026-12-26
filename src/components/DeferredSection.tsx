import React from 'react';

type DeferredSectionProps = {
  anchorId: string;
  placeholderClassName: string;
  children: React.ReactNode;
};

type LoadFailureProps = {
  anchorId: string;
  className: string;
};

class SectionLoadErrorBoundary extends React.Component<
  React.PropsWithChildren<LoadFailureProps>,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div id={this.props.anchorId} className={this.props.className} role="alert">
          <div className="container mx-auto px-4 py-12 text-center">
            <p>이 섹션을 불러오지 못했습니다.</p>
            <button
              type="button"
              className="mt-4 rounded-md bg-blue-800 px-4 py-2 font-semibold text-white"
              onClick={() => window.location.reload()}
            >
              다시 시도
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Loads a homepage section as its own chunk. The section is still part of the
 * prerendered HTML, so search engines and AI crawlers can read it without JavaScript.
 */
const DeferredSection: React.FC<DeferredSectionProps> = ({
  anchorId,
  placeholderClassName,
  children,
}) => (
  <SectionLoadErrorBoundary anchorId={anchorId} className={placeholderClassName}>
    <React.Suspense fallback={<div id={anchorId} aria-hidden="true" className={placeholderClassName} />}>
      {children}
    </React.Suspense>
  </SectionLoadErrorBoundary>
);

export default DeferredSection;
