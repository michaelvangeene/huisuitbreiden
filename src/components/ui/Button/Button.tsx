import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  isLoading?: boolean;
  as?: React.ElementType | string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ children, variant = 'primary', href, className = '', isLoading, as, ...props }, ref) => {
    const btnClass = `${styles.btn} ${styles[variant]} ${className}`.trim();

    if (href) {
      if (href.startsWith('http')) {
        return (
          <a href={href} className={btnClass} ref={ref as React.Ref<HTMLAnchorElement>}>
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={btnClass} ref={ref as React.Ref<HTMLAnchorElement>}>
          {children}
        </Link>
      );
    }

    return (
      <button className={btnClass} ref={ref as React.Ref<HTMLButtonElement>} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
