import React from 'react';

interface InputProps {
  type?: 'text' | 'number' | 'email' | 'password' | 'date' | 'time' | string;
  id?: string;
  name?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  min?: string;
  max?: string;
  step?: number;
  disabled?: boolean;
  success?: boolean;
  error?: boolean;
  hint?: string;
}

function Input({
  type = 'text',
  id,
  name,
  placeholder,
  className = '',
  disabled = false,
  error = false,
  hint = '',
  max,
  min,
  onChange,
  step,
  success = false,
  value,
}: InputProps) {
  let inputClasses = `h-11 w-full rounded-lg border shadow-theme-xs appearance-none px-4 py-2.5 text-sm placeholder:text-gray-400 focus:outline-hidden focus:ring-3 ${className} `;

  if (disabled) {
    inputClasses += ' text-gray-500 border-gray-500 opacity-50 bg-gray-100 cursor-not-allowed';
  } else if (error) {
    inputClasses += ' border-red-500 focus:border-red-300 focus:ring-red-500/2';
  } else if (success) {
    inputClasses += ' border-success-500 focus:border-success-300 focus:ring-success-500/20';
  } else {
    inputClasses += ' bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20';
  }

  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={inputClasses}
      />

      {hint && (
        <p
          className={`mt-1.5 text-xs ${error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-500'}`}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

export default Input;
