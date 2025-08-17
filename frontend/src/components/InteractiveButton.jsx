import React, { useState } from 'react';
import { Button } from './ui/button';

const InteractiveButton = ({ 
  children, 
  onClick, 
  variant = 'default', 
  effect = 'ripple',
  className = '',
  ...props 
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    if (effect === 'ripple') {
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      const newRipple = {
        id: Date.now(),
        x,
        y,
        size
      };

      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }

    if (effect === 'pulse') {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 200);
    }

    onClick && onClick(e);
  };

  const getEffectClasses = () => {
    switch (effect) {
      case 'pulse':
        return isAnimating ? 'animate-pulse scale-95' : 'hover:scale-105';
      case 'bounce':
        return 'hover:animate-bounce';
      case 'shake':
        return 'hover:animate-shake';
      default:
        return 'transform transition-transform duration-200 hover:scale-105';
    }
  };

  return (
    <Button
      className={`
        relative overflow-hidden transition-all duration-300
        ${getEffectClasses()} 
        ${className}
      `}
      variant={variant}
      onClick={handleClick}
      {...props}
    >
      {children}
      
      {/* Ripple effect */}
      {effect === 'ripple' && ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}

      {/* Gradient overlay for enhanced interaction */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-700" />
    </Button>
  );
};

export default InteractiveButton;