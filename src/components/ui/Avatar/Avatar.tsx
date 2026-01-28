import { cn } from '@lib/utils';

interface AvatarProps {
    src?: string;
    name?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
    className?: string;
}

export const Avatar = ({ src, name, size = 'md', className }: AvatarProps) => {
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    };

    const sizes = {
        xs: 'h-6 w-6 text-[10px]',
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
        xxl: 'h-32 w-32 text-2xl',
    };

    const hasName = !!name;

    return (
        <div
            className={cn(
                'relative flex shrink-0 overflow-hidden rounded-full border-2 border-white/50 bg-secondary-100 ring-1 ring-secondary-200/20 shadow-sm',
                sizes[size],
                className
            )}
        >
            {src ? (
                <img src={src} alt={name || 'Avatar'} className="aspect-square h-full w-full object-cover" />
            ) : (
                <div className="flex h-full w-full items-center justify-center font-bold text-secondary-500">
                    {hasName ? getInitials(name!) : ''}
                </div>
            )}
        </div>
    );
};
