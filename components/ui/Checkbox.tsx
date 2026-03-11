import React from 'react';
import { cn } from '@/lib/utils';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <label className="flex items-center space-x-3 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            'w-5 h-5 border-2 border-charcoal/30 rounded text-rosegold focus:ring-2 focus:ring-rosegold focus:ring-offset-0 cursor-pointer',
            className
          )}
          {...props}
        />
        <span className="text-sm text-charcoal">{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
