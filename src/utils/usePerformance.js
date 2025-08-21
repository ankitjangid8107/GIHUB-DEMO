import { useEffect, useRef } from 'react';

export const usePerformance = (componentName) => {
  const startTime = useRef(performance.now());
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      const loadTime = performance.now() - startTime.current;
      
      // Log performance data in development
      if (process.env.NODE_ENV === 'development') {
        console.log(`🚀 ${componentName} loaded in ${loadTime.toFixed(2)}ms`);
      }

      // Send to analytics in production (if needed)
      if (process.env.NODE_ENV === 'production' && loadTime > 1000) {
        // You can send this to your analytics service
        console.warn(`⚠️ Slow component load: ${componentName} took ${loadTime.toFixed(2)}ms`);
      }
    }
  }, [componentName]);

  return {
    markLoadComplete: () => {
      const loadTime = performance.now() - startTime.current;
      return loadTime;
    }
  };
};

export const usePageLoad = (pageName) => {
  useEffect(() => {
    const startTime = performance.now();
    
    const handleLoad = () => {
      const loadTime = performance.now() - startTime;
      if (process.env.NODE_ENV === 'development') {
        console.log(`📄 ${pageName} page fully loaded in ${loadTime.toFixed(2)}ms`);
      }
    };

    // Listen for when the page is fully loaded
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, [pageName]);
}; 