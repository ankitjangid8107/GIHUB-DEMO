import React from 'react';
import { cn } from '../utils/cn';

const LoadingSpinner = ({ 
  size = 'md', 
  className, 
  showText = true, 
  text = 'Loading...' 
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  return (
    <div className={cn(
      "flex flex-col items-center justify-center space-y-4",
      className
    )}>
      <div className={cn(
        "border-4 border-primary border-t-transparent rounded-full animate-spin",
        sizeClasses[size]
      )}></div>
      {showText && (
        <p className="text-muted-foreground font-body text-sm animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner; 