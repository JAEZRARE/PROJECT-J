import React from 'react';

// Layout centralizado inspirado no design system da Apple com fluidez do Spotify
const CentralizedLayout = ({ children, className = "", maxWidth = "1200px" }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-all duration-500">
      {/* Container Centralizado */}
      <div 
        className={`mx-auto px-6 ${className}`}
        style={{ maxWidth }}
      >
        {/* Padding interno de 24px */}
        <div className="py-6">
          {children}
        </div>
      </div>
      
      {/* Background Pattern sutil inspirado no Spotify */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600" 
             style={{
               backgroundImage: `
                 radial-gradient(circle at 25% 25%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                 radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
               `
             }} 
        />
      </div>
    </div>
  );
};

export default CentralizedLayout;