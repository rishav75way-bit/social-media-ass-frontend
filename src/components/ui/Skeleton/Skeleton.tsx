import { type CSSProperties, useMemo } from 'react';
import { cn } from '@lib/utils';

interface SkeletonProps {
    width?: string | number;
    height?: string | number;
    circle?: boolean;
    className?: string;
    style?: CSSProperties;
    count?: number;
}

export const Skeleton = ({
    width,
    height,
    circle = false,
    className,
    style: styleProp,
    count = 1,
}: SkeletonProps) => {
    const style: CSSProperties = {
        width: width || '100%',
        height: height || (circle ? width : '1em'),
        ...styleProp,
    };

    const skeletonKeys = useMemo(() => {
        const makeKey = () => {
            if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
                return crypto.randomUUID();
            }
            return `${Date.now()}-${Math.random()}`;
        };
        return Array.from({ length: count }, makeKey);
    }, [count]);

    const skeletons = skeletonKeys.map((key) => (
        <div
            key={key}
            className={cn(
                'animate-pulse bg-secondary-200',
                circle ? 'rounded-full' : 'rounded-lg',
                count > 1 && 'mb-2',
                className
            )}
            style={style}
        />
    ));

    return count > 1 ? <>{skeletons}</> : skeletons[0];
};
