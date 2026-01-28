import { useEffect, useRef, useState, type RefObject } from 'react';

interface UseIntersectionObserverProps {
    threshold?: number;
    root?: Element | null;
    rootMargin?: string;
}

export const useIntersectionObserver = (
    options: UseIntersectionObserverProps = {}
): [RefObject<HTMLDivElement>, boolean] => {
    const { threshold = 0, root = null, rootMargin = '0px' } = options;
    const [isIntersecting, setIsIntersecting] = useState(false);
    const targetRef = useRef<HTMLDivElement>(null!);

    useEffect(() => {
        const target = targetRef.current;
        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsIntersecting(entry.isIntersecting);
            },
            { threshold, root, rootMargin }
        );

        observer.observe(target);

        return () => {
            observer.unobserve(target);
        };
    }, [threshold, root, rootMargin]);

    return [targetRef, isIntersecting];
};
