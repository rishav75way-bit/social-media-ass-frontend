import { type ReactNode } from 'react';
import { cn } from '@lib/utils';

interface CardProps {
    children: ReactNode;
    hoverable?: boolean;
    noPadding?: boolean;
    className?: string;
}

export const Card = ({ children, hoverable = false, className }: CardProps) => {
    return (
        <div className={cn(
            'bg-white border border-secondary-200 rounded-2xl overflow-hidden transition-all duration-200',
            hoverable && 'hover:shadow-md hover:border-secondary-300',
            className
        )}>
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className }: { children: ReactNode; className?: string }) => {
    return <div className={cn('px-5 py-4 border-b border-secondary-100', className)}>{children}</div>;
};

export const CardBody = ({ children, className, noPadding = false }: { children: ReactNode; className?: string; noPadding?: boolean }) => {
    return <div className={cn(!noPadding && 'p-5', className)}>{children}</div>;
};

export const CardFooter = ({ children, className }: { children: ReactNode; className?: string }) => {
    return <div className={cn('px-5 py-4 border-t border-secondary-100 bg-secondary-50/50', className)}>{children}</div>;
};
