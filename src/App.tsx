import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Support = lazy(() => import('./pages/Support'));
const Review = lazy(() => import('./pages/Review'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center bg-white">
      <div className="w-7 h-7 rounded-full border-2 border-[#C7E1EC] border-t-[#0B5D7A] animate-spin" aria-label="Loading page" />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="services" element={<Services />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<ProductDetails />} />
              <Route path="privacy/:id" element={<PrivacyPolicy />} />
              <Route path="support/:id" element={<Support />} />
              <Route path="contact" element={<Contact />} />
              <Route path="about" element={<About />} />
              <Route path="review" element={<Review />} />

              {/* Short shareable marketing redirects */}
              <Route path="apps" element={<Navigate to="/products" replace />} />
              <Route path="diskcleaner" element={<Navigate to="/products/rb-disk-cleaner" replace />} />
              <Route path="rbshare" element={<Navigate to="/products/rb-share" replace />} />
              <Route path="rbplayer" element={<Navigate to="/products/rb-player" replace />} />
              <Route path="audio" element={<Navigate to="/products/rb-audio-extractor" replace />} />

              {/* 404 catch-all */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
