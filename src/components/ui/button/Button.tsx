import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  size?: 'sm' | 'md';
  variant?: 'primary' | 'outline';
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  outlineColor?: string
}

function Button({
  children,
  className = '',
  disabled = false,
  endIcon,
  onClick,
  size = 'md',
  startIcon,
  variant = 'primary',
  outlineColor = ''
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-3 text-sm",
    md: "px-5 py-3.5 text-sm",
  };

  const variantClasses = {
    primary:
      'bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300',
    outline:
      `bg-white   hover:bg-gray-50 border ${outlineColor ? outlineColor : "ring-1 ring-inset ring-gray-300 text-gray-700"}`,
  };

  return (
    <>
      <button
        className={`inline-flex items-center justify-center gap-2 rounded-lg transition ${className} ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
        onClick={onClick}
        disabled={disabled}
      >
        {startIcon && <span className="flex items-center">{startIcon}</span>}
        {children}
        {endIcon && <span className="flex items-center">{endIcon}</span>}
      </button>
    </>
  );
}

export default Button;
