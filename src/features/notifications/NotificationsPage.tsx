import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { fetchNotifications, markAsRead } from '../notifications';
import { Skeleton } from '@components/ui/Skeleton/Skeleton';
import { BellOff } from 'lucide-react';
import type { RootState } from '@store/store';
import type { Notification } from '@/types';
import { NotificationItem } from './components/NotificationItem';

export const NotificationsPage = () => {
    const dispatch = useAppDispatch();
    const { notifications, isLoading } = useAppSelector((state: RootState) => state.notifications);

    useEffect(() => {
        dispatch(fetchNotifications(1));
    }, [dispatch]);

    const handleNotificationClick = (notification: Notification) => {
        if (!notification.read) {
            dispatch(markAsRead(notification.id));
        }
    };

    const unreadCount = notifications.filter((n: Notification) => !n.read).length;
    const hasNotifications = notifications.length > 0;
    const showLoading = isLoading && !hasNotifications;

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black text-secondary-900 tracking-tight">Notifications</h1>
                {hasNotifications && (
                    <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-bold">
                        {unreadCount} New
                    </span>
                )}
            </div>

            <div className="space-y-3">
                {showLoading ? (
                    <Skeleton width="100%" height={80} count={5} className="rounded-2xl" />
                ) : hasNotifications ? (
                    notifications.map((notification: Notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onClick={handleNotificationClick}
                        />
                    ))
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-secondary-200">
                        <div className="w-16 h-16 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <BellOff className="text-secondary-300" size={32} />
                        </div>
                        <p className="text-secondary-500 font-bold text-lg">No notifications yet</p>
                    </div>
                )}
            </div>
        </div>
    );
};
