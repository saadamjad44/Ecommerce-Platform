import React from 'react';
import { cn } from '@/lib/utils';

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <label className="flex items-center space-x-3 cursor-pointer">
        <input
          ref={ref}
          type="radio"
          className={cn(
            'w-5 h-5 border-2 border-charcoal/30 text-rosegold focus:ring-2 focus:ring-rosegold focus:ring-offset-0 cursor-pointer',
            className
          )}
          {...props}
        />
        <span className="text-sm text-charcoal">{label}</span>
      </label>
    );
  }
);

Radio.displayName = 'Radio';
