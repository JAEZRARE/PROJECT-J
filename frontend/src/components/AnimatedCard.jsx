import React, { useState } from 'react';
import { Card } from './ui/card';

const AnimatedCard = ({ children, className = '', hoverEffect = 'lift', ...props }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getHoverClasses = () => {
    switch (hoverEffect) {
      case 'lift':
        return 'transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-2';
      case 'glow':
        return 'transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20';
      case 'pulse':
        return 'transition-all duration-300 hover:scale-102 hover:shadow-lg';
      case 'rotate':
        return 'transform transition-all duration-300 hover:rotate-1 hover:scale-105';
      default:
        return 'transition-all duration-300 hover:shadow-lg';
    }
  };

  return (
    <Card
      className={`${getHoverClasses()} ${className} cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
      
      {/* Animated border effect */}
      {isHovered && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-600/20 to-blue-600/20 pointer-events-none animate-pulse" />
      )}
    </Card>
  );
};

export default AnimatedCard;