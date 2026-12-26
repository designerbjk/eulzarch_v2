import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

const Company = lazy(() => import('./pages/Company'));
const Business = lazy(() => import('./pages/Business'));
const Contact = lazy(() => import('./pages/Contact'));
const News = lazy(() => import('./pages/News'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const ProjectGallery = lazy(() =>
  import('./components/ProjectGallery').then((module) => ({
    default: module.ProjectGallery,
  })),
);
const ProjectDetails = lazy(() => import('./components/Project_Details'));
const ProjectMovie = lazy(() => import('./components/ProjectMovie'));

const RouteFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="container mx-auto min-h-screen px-4 py-16 text-center text-gray-600"
  >
    페이지를 불러오는 중입니다…
  </div>
);

class RouteErrorBoundary extends React.Component<
  React.PropsWithChildren,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="container mx-auto min-h-[40vh] px-4 py-16 text-center text-gray-700"
        >
          <p className="mb-4">페이지를 불러오지 못했습니다.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-md bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            다시 시도
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const LazyRoute: React.FC<React.PropsWithChildren> = ({ children }) => (
  <RouteErrorBoundary>
    <Suspense fallback={<RouteFallback />}>{children}</Suspense>
  </RouteErrorBoundary>
);

const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="container mx-auto p-4">
    <h1 className="text-2xl font-bold">{title}</h1>
    <p>This is a placeholder page for {title}.</p>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="company" element={<LazyRoute><Company /></LazyRoute>} />
        <Route path="business" element={<LazyRoute><Business /></LazyRoute>} />
        <Route path="news" element={<LazyRoute><News /></LazyRoute>} />
        <Route path="blog" element={<LazyRoute><Blog /></LazyRoute>} />
        <Route path="blog/:postSlug" element={<LazyRoute><BlogPost /></LazyRoute>} />
        <Route path="project">
          <Route path="gallery" element={<LazyRoute><ProjectGallery /></LazyRoute>} />
          <Route path="gallery/:projectSlug" element={<LazyRoute><ProjectDetails /></LazyRoute>} />
          <Route path="movie" element={<LazyRoute><ProjectMovie /></LazyRoute>} />
        </Route>
        <Route path="contact" element={<LazyRoute><Contact /></LazyRoute>} />
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Route>
    </Routes>
  );
}

export default App;
