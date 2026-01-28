import { type ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@lib/utils';
import { useClickOutside } from '@hooks/useClickOutside';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal = ({ isOpen, onClose, title, children, size = 'md' }: ModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useClickOutside(modalRef as React.RefObject<HTMLElement>, onClose);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
    };

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            
            <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-sm animate-in fade-in duration-200" />

            
            <div
                ref={modalRef}
                className={cn(
                    'relative w-full bg-white rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden',
                    sizes[size]
                )}
            >
                <div className="flex items-center justify-between p-6 border-b border-secondary-100">
                    {title && <h2 className="text-xl font-bold text-secondary-900">{title}</h2>}
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>,
        document.body
    );
};
