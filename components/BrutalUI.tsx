import React from 'react';

export const BrutalButton: React.FC<{
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}> = ({ onClick, children, className = "", disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      border-4 border-brutal-black bg-brutal-white px-6 py-3 
      font-mono font-bold uppercase tracking-tighter
      transition-all duration-75
      hover:bg-brutal-black hover:text-brutal-white
      active:translate-y-1 active:translate-x-1 active:shadow-none
      disabled:opacity-50 disabled:cursor-not-allowed
      shadow-brutal
      ${className}
    `}
  >
    {children}
  </button>
);

export const BrutalInput: React.FC<{
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  onKeyDown?: (e: React.KeyboardEvent) => void;
}> = ({ value, onChange, placeholder, onKeyDown }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    onKeyDown={onKeyDown}
    placeholder={placeholder}
    className="
      w-full border-4 border-brutal-black bg-white p-4 
      font-mono text-xl font-bold uppercase placeholder:text-brutal-gray
      focus:outline-none focus:ring-4 focus:ring-brutal-red focus:ring-offset-2
      shadow-brutal
    "
  />
);

export const BrutalCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}> = ({ children, className = "", hoverEffect = false, onClick }) => (
  <div
    onClick={onClick}
    className={`
      border-4 border-brutal-black bg-white p-4
      ${hoverEffect ? 'cursor-pointer hover:bg-brutal-red hover:text-white hover:shadow-brutal-hover transition-all duration-75' : ''}
      shadow-brutal
      ${className}
    `}
  >
    {children}
  </div>
);

export const BrutalTag: React.FC<{ text: string; invert?: boolean }> = ({ text, invert = false }) => (
  <span className={`
    inline-block border-2 border-brutal-black px-2 py-1 text-xs font-bold uppercase mr-2 mb-2
    ${invert ? 'bg-brutal-black text-white' : 'bg-white text-brutal-black'}
  `}>
    {text}
  </span>
);
