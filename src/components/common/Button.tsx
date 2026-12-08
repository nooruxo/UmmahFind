import React from 'react';
import {Loader2} from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverted' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#065F46] text-[#F5F8F6] hover:bg-[#044E3A] active:scale-[0.99] border border-transparent shadow-xs',
  secondary:
    'bg-white text-[#14212B] hover:bg-[#EDF3EF] border border-[#DCE5E0] active:scale-[0.99]',
  ghost:
    'bg-transparent text-[#14212B] hover:bg-[#E8F0EC] border border-transparent',
  inverted:
    'bg-[#F5F8F6] text-[#102E2A] hover:bg-white border border-transparent active:scale-[0.99]',
  danger:
    'bg-white text-[#991B1B] hover:bg-[#FEF2F2] border border-[#FECACA] active:scale-[0.99]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3.5 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  className = '',
  children,
  type = 'button',
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
};
