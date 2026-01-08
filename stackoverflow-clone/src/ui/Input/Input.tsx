import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({label, error, className = "", ...rest}: InputProps) => {
  const borderStyle = error ? 'border-red-500' : 'border-gray-300';

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && 
      <label className="text-sm text-gray-700">{label}</label>
      }
      <input
        className={`border ${borderStyle} rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        {...rest}
      />
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};