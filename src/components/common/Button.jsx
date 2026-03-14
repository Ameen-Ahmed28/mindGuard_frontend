/**
 * Button component with variants.
 * 
 * Design: Calming healthcare-focused styling with soft shadows and smooth transitions.
 */

import React from 'react';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  danger: 'px-6 py-3 bg-error hover:bg-error-dark text-white font-semibold rounded-xl transition-all duration-300 shadow-soft hover:shadow-lg',
  ghost: 'btn-ghost',
  link: 'text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2 transition-colors',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon = null,
  iconPosition = 'left',
  ...props
}) {
  const baseClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;
  
  const combinedClasses = `
    ${baseClasses}
    ${sizeClasses}
    inline-flex items-center justify-center gap-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    ${className}
  `.trim();

  return (
    <button
      className={combinedClasses}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Loading...
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" />}
        </>
      )}
    </button>
  );
}

export default Button;
