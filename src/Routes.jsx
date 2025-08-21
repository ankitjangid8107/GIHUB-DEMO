import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import LoadingSpinner from "components/LoadingSpinner";
import NotFound from "pages/NotFound";
import AdminAuth from "components/AdminAuth";

// Lazy load components for better performance
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const Resume = lazy(() => import('./pages/resume'));
const ContactPage = lazy(() => import('./pages/contact'));
const Projects = lazy(() => import('./pages/projects'));
const About = lazy(() => import('./pages/about'));
const Homepage = lazy(() => import('./pages/homepage'));
const Blog = lazy(() => import('./pages/blog'));

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <LoadingSpinner size="lg" text="Loading your portfolio..." />
          </div>
        }>
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<Homepage />} />
            
            {/* Admin Routes - Hidden from navigation */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <AdminAuth>
                <AdminDashboard />
              </AdminAuth>
            } />
            
            {/* Public Routes */}
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
