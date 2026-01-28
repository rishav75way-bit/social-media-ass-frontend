import { type TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
    showCharCount?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, fullWidth = false, showCharCount = false, className, maxLength, value, ...props }, ref) => {
        const currentLength = String(value || '').length;
        const isAtLimit = maxLength && currentLength >= maxLength;

        return (
            <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
                {label && (
                    <label className="text-sm font-medium text-secondary-700 ml-1">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <textarea
                        ref={ref}
                        className={cn(
                            'flex min-h-[120px] w-full rounded-xl border-2 border-secondary-200 bg-white px-4 py-3 text-sm transition-all duration-200 resize-none',
                            'placeholder:text-secondary-400 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-50',
                            'disabled:cursor-not-allowed disabled:opacity-50',
                            error && 'border-red-500 focus:border-red-500 focus:ring-red-50',
                            className
                        )}
                        maxLength={maxLength}
                        value={value}
                        {...props}
                    />
                    {showCharCount && maxLength && (
                        <span className={cn(
                            'absolute bottom-3 right-3 text-[10px] font-bold px-1.5 py-0.5 rounded-md',
                            isAtLimit ? 'bg-red-50 text-red-500' : 'bg-secondary-50 text-secondary-400'
                        )}>
                            {currentLength}/{maxLength}
                        </span>
                    )}
                </div>
                {error && <span className="text-xs font-medium text-red-500 ml-1 mt-0.5">{error}</span>}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
