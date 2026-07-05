import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold px-6 py-3 rounded-md transition-all duration-300 active:scale-[0.98]';
  
  const variants = {
    primary: 'bg-[var(--color-primary)] text-[var(--color-stone-900)] hover:bg-[#e5b80c] shadow-sm hover:shadow-md hover:-translate-y-0.5',
    outline: 'border-2 border-[var(--color-stone-900)] text-[var(--color-stone-900)] hover:bg-[var(--color-stone-900)] hover:text-white hover:shadow-sm hover:-translate-y-0.5',
    ghost: 'text-[var(--color-stone-900)] hover:bg-black/5 hover:-translate-y-0.5',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
