import Link from 'next/link';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: 'ghost' | 'outline' | 'primary';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = '',
  href,
  variant = 'primary',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold px-6 py-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 active:scale-[0.98]';
  
  const variants = {
    ghost: 'text-[var(--color-stone-900)] hover:bg-black/5 active:bg-black/10',
    outline: 'border-2 border-[var(--color-stone-900)] text-[var(--color-stone-900)] hover:bg-[var(--color-stone-900)] hover:text-white hover:shadow-md hover:-translate-y-0.5',
    primary: 'bg-[var(--color-primary)] text-[var(--color-stone-900)] hover:brightness-95 hover:shadow-md hover:-translate-y-0.5',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link className={classes} href={href}>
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
