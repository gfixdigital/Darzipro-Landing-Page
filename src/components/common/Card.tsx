import React from 'react';

interface CardProps {
  id?: string;
  variant?: 'flat' | 'bordered' | 'elevated' | 'glass' | 'dark';
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  id,
  variant = 'bordered',
  className = '',
  children
}) => {
  const baseStyle = 'rounded-2xl transition-all duration-300 overflow-hidden';
  
  const variants = {
    flat: 'bg-slate-50 border-0',
    bordered: 'bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200/80',
    elevated: 'bg-white shadow-xl shadow-slate-100/40 border border-slate-50/50',
    glass: 'bg-white/80 backdrop-blur-md border border-white/20 shadow-lg shadow-slate-100/30',
    dark: 'bg-slate-900 text-white border border-slate-800 shadow-xl'
  };

  return (
    <div
      id={id}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`px-6 py-5 border-b border-slate-100 flex items-center justify-between ${className}`}>
    {children}
  </div>
);

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between ${className}`}>
    {children}
  </div>
);
