/**
 * Card component for content containers.
 * 
 * Design: Soft white cards with subtle shadows for a calming effect.
 */

import React from 'react';

export function Card({
  children,
  className = '',
  title = null,
  subtitle = null,
  icon: Icon = null,
  ...props
}) {
  return (
    <div className={`card ${className}`} {...props}>
      {(title || Icon) && (
        <div className="flex items-center gap-3 mb-4">
          {Icon && (
            <div className="p-2.5 bg-primary-50 rounded-xl">
              <Icon className="w-6 h-6 text-primary-600" />
            </div>
          )}
          <div>
            {title && <h3 className="text-lg font-semibold text-stone-dark">{title}</h3>}
            {subtitle && <p className="text-sm text-stone-light">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`pb-4 border-b border-cream-300 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`pt-4 border-t border-cream-300 ${className}`}>
      {children}
    </div>
  );
}

export default Card;
