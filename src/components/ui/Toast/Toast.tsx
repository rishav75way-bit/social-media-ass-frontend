import { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
    id: string;
    message: string;
    type?: ToastType;
    onClose: (id: string) => void;
}

const toastConfig = {
    success: {
        icon: CheckCircle,
        className: 'bg-green-50 border-green-200 text-green-800',
        iconClassName: 'text-green-500',
    },
    error: {
        icon: AlertCircle,
        className: 'bg-red-50 border-red-200 text-red-800',
        iconClassName: 'text-red-500',
    },
    info: {
        icon: Info,
        className: 'bg-blue-50 border-blue-200 text-blue-800',
        iconClassName: 'text-blue-500',
    },
};

export const Toast = ({ id, message, type = 'info', onClose }: ToastProps) => {
    const config = toastConfig[type];
    const Icon = config.icon;
    const handleClose = () => onClose(id);

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(id);
        }, 5000);
        return () => clearTimeout(timer);
    }, [id, onClose]);

    return (
        <div className={cn(
            'flex items-center gap-3 p-4 rounded-2xl border shadow-lg backdrop-blur-sm animate-in slide-in-from-right-10 fade-in duration-300 pointer-events-auto min-w-[300px]',
            config.className
        )}>
            <div className={cn('p-1 rounded-full', config.iconClassName)}>
                <Icon size={20} />
            </div>
            <p className="flex-1 text-sm font-bold leading-tight">{message}</p>
            <button
                onClick={handleClose}
                className="p-1 rounded-lg hover:bg-black/5 transition-colors text-secondary-400"
            >
                <X size={16} />
            </button>
        </div>
    );
};
