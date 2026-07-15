import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'slate' | 'amber' | 'green' | 'blue' | 'purple' | 'rose';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'sm',
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center font-semibold rounded-full tracking-wide';
  
  const variants = {
    slate: 'bg-slate-100 text-slate-800 border border-slate-200/50',
    amber: 'bg-primary-50 text-primary-700 border border-primary-200/50',
    green: 'bg-emerald-50 text-emerald-800 border border-emerald-200/40',
    blue: 'bg-sky-50 text-sky-800 border border-sky-200/40',
    purple: 'bg-purple-50 text-purple-800 border border-purple-200/40',
    rose: 'bg-rose-50 text-rose-800 border border-rose-200/40'
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3.5 py-1.5 text-sm'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};
