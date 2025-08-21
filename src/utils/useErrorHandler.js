import { useState, useCallback } from 'react';

export const useErrorHandler = () => {
  const [error, setError] = useState(null);

  const handleError = useCallback((error, context = '') => {
    console.error(`Error in ${context}:`, error);
    
    // Set user-friendly error message
    let userMessage = 'Something went wrong. Please try again.';
    
    if (error?.response?.status === 404) {
      userMessage = 'The requested resource was not found.';
    } else if (error?.response?.status === 500) {
      userMessage = 'Server error. Please try again later.';
    } else if (error?.message) {
      userMessage = error.message;
    }
    
    setError(userMessage);
    
    // Clear error after 5 seconds
    setTimeout(() => {
      setError(null);
    }, 5000);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    error,
    handleError,
    clearError
  };
};

export const useAsyncOperation = (asyncFunction) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { handleError } = useErrorHandler();

  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await asyncFunction(...args);
      return result;
    } catch (err) {
      handleError(err, asyncFunction.name);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncFunction, handleError]);

  return {
    loading,
    error,
    execute
  };
}; 