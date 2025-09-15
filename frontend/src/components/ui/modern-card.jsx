import React from 'react';
import { cn } from '../../lib/utils';

// Card moderno com estética Apple - bordas suaves, sombras sutis, glassmorphism
const ModernCard = React.forwardRef(({ className, variant = 'default', ...props }, ref) => {
  const variants = {
    default: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
    glass: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/30',
    gradient: 'bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200 dark:border-purple-800',
    elevated: 'bg-white dark:bg-gray-800 border-0 shadow-xl shadow-gray-900/10 dark:shadow-black/20'
  };

  return (
    <div
      ref={ref}
      className={cn(
        // Base styles
        'rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/5 dark:hover:shadow-black/10',
        // Variant styles
        variants[variant],
        className
      )}
      {...props}
    />
  );
});

ModernCard.displayName = 'ModernCard';

const ModernCardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6 pb-4', className)}
    {...props}
  />
));

ModernCardHeader.displayName = 'ModernCardHeader';

const ModernCardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-2xl font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100', className)}
    {...props}
  />
));

ModernCardTitle.displayName = 'ModernCardTitle';

const ModernCardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-gray-600 dark:text-gray-400', className)}
    {...props}
  />
));

ModernCardDescription.displayName = 'ModernCardDescription';

const ModernCardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div 
    ref={ref} 
    className={cn('p-6 pt-0', className)} 
    {...props} 
  />
));

ModernCardContent.displayName = 'ModernCardContent';

const ModernCardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));

ModernCardFooter.displayName = 'ModernCardFooter';

export { 
  ModernCard, 
  ModernCardHeader, 
  ModernCardFooter, 
  ModernCardTitle, 
  ModernCardDescription, 
  ModernCardContent 
};