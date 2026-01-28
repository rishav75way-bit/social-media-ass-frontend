import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, fullWidth = false, className, type = 'text', ...props }, ref) => {
        return (
            <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
                {label && (
                    <label className="text-sm font-medium text-secondary-700 ml-1">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    type={type}
                    className={cn(
                        'flex h-11 w-full rounded-xl border-2 border-secondary-200 bg-white px-4 py-2 text-sm transition-all duration-200',
                        'placeholder:text-secondary-400 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-50',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        error && 'border-red-500 focus:border-red-500 focus:ring-red-50',
                        className
                    )}
                    {...props}
                />
                {error && <span className="text-xs font-medium text-red-500 ml-1 mt-0.5">{error}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';
