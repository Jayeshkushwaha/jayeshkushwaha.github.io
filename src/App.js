import './App.css';
import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import { ScrollProgress, CustomCursor } from './components/WowEffects';
import Hero from './sections/Hero/Hero';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

const Projects = lazy(() => import('./sections/Projects/Projects'));
const EditorialExtras = lazy(() => import('./sections/EditorialExtras/EditorialExtras'));
const Experience = lazy(() => import('./sections/Experience/Experience'));
const Footer = lazy(() => import('./sections/Footer/Footer'));

const LoadingFallback = () => (
  <div style={{
    padding: '48px 20px',
    textAlign: 'center',
    color: 'var(--muted)',
    fontFamily: "var(--sans)",
    fontSize: '0.9rem'
  }}>
    Loading section...
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <ScrollToTop />
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <Projects />
        <EditorialExtras />
        <Experience />
        <Footer />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
