import React, { useEffect, useRef, useState } from 'react';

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

const DeferredSection: React.FC<DeferredSectionProps> = ({
  anchorId,
  placeholderClassName,
  children,
}) => {
  const [isActivated, setIsActivated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.location.hash === `#${anchorId}` || !('IntersectionObserver' in window)) {
      setIsActivated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActivated(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin: '400px 0px', threshold: 0 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [anchorId]);

  const placeholder = (role?: 'alert') => (
    <div
      ref={sectionRef}
      id={anchorId}
      data-deferred-section={anchorId}
      aria-hidden={role ? undefined : true}
      role={role}
      className={placeholderClassName}
    >
      {role ? (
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
      ) : null}
    </div>
  );

  if (!isActivated) {
    return placeholder();
  }

  return (
    <SectionLoadErrorBoundary anchorId={anchorId} className={placeholderClassName}>
      <React.Suspense fallback={placeholder()}>
        {children}
      </React.Suspense>
    </SectionLoadErrorBoundary>
  );
};

export default DeferredSection;
