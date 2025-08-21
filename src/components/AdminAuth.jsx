import React, { useEffect, useState, lazy } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
const AdminLogin = lazy(() => import('../pages/admin/Login'));

const AdminAuth = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    const adminAuth = localStorage.getItem('adminAuthenticated');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (adminAuth === 'true' && loginTime) {
      // Check if login is not older than 24 hours
      const loginDate = new Date(loginTime);
      const now = new Date();
      const hoursDiff = (now - loginDate) / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        setIsAuthenticated(true);
      } else {
        // Session expired
        localStorage.removeItem('adminAuthenticated');
        localStorage.removeItem('adminLoginTime');
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
    }
    
    setIsLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminLoginTime');
    setIsAuthenticated(false);
    navigate('/admin');
  };

  // Add logout function to window for global access
  useEffect(() => {
    if (isAuthenticated) {
      window.adminLogout = handleLogout;
    }
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-heading font-bold text-foreground mb-2">
            Verifying Admin Access
          </h2>
          <p className="text-muted-foreground">
            Checking authentication status...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <div className="admin-layout">
      {/* Admin Header */}
      <div className="bg-primary text-white px-4 py-2 text-sm">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <span className="font-medium">Admin Panel</span>
            <span className="text-primary-200">•</span>
            <span className="text-primary-200">Ankit Jangid Portfolio</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-primary-200">
              Logged in as: <span className="font-medium">admin</span>
            </span>
            <button
              onClick={handleLogout}
              className="text-primary-200 hover:text-white transition-colors text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      
      {children}
    </div>
  );
};

export default AdminAuth; 