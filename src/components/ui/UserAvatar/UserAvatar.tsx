import { cn } from '@lib/utils';

interface UserAvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
};


export const UserAvatar = ({ name, size = 'sm', className }: UserAvatarProps) => {
    const initial = name.charAt(0).toUpperCase();

    return (
        <div
            className={cn(
                'rounded-full bg-gradient-to-br from-primary-400 to-primary-600',
                'flex items-center justify-center text-white font-bold',
                'ring-2 ring-primary-50',
                sizeClasses[size],
                className
            )}
        >
            {initial}
        </div>
    );
};
