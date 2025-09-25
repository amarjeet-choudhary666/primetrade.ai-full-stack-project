import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  glass = false 
}) => {
  const baseClasses = glass 
    ? 'glass-card p-6 animate-fade-in-up'
    : 'bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6 animate-fade-in-up';
  
  const hoverClasses = hover 
    ? 'hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer'
    : 'hover:shadow-xl transition-all duration-300';

  return (
    <div className={`${baseClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};