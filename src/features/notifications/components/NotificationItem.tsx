import { Card, CardBody } from '@components/ui/Card/Card';
import { UserAvatar } from '@components/ui/UserAvatar/UserAvatar';
import { formatDate, cn } from '@lib/utils';
import { getNotificationIcon, getNotificationMessage } from '../helpers/notificationHelpers';
import type { Notification } from '@/types';

interface NotificationItemProps {
    notification: Notification;
    onClick: (notification: Notification) => void;
}


export const NotificationItem = ({ notification, onClick }: NotificationItemProps) => {
    const handleClick = () => onClick(notification);

    return (
        <Card
            className={cn(
                'transition-all duration-200 border-none shadow-sm hover:shadow-md cursor-pointer group',
                notification.read
                    ? 'bg-white opacity-80'
                    : 'bg-primary-50/50 ring-1 ring-inset ring-primary-100'
            )}
        >
            <CardBody className="p-4">
                <div className="flex items-start gap-4" onClick={handleClick}>
                    <div className="relative">
                        <UserAvatar name={notification.sender.fullName} size="md" />
                        <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                            {getNotificationIcon(notification.type)}
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                            <p className="text-secondary-800 font-medium leading-snug">
                                <span className="font-black text-secondary-900">
                                    {notification.sender.fullName}
                                </span>{' '}
                                {getNotificationMessage(notification.type)}
                            </p>
                            <span className="text-[10px] font-bold text-secondary-400 whitespace-nowrap uppercase tracking-wider">
                                {formatDate(notification.createdAt)}
                            </span>
                        </div>
                        {notification.post && (
                            <p className="mt-1 text-xs text-secondary-500 truncate">
                                {notification.post.content}
                            </p>
                        )}
                    </div>

                    {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0 animate-pulse" />
                    )}
                </div>
            </CardBody>
        </Card>
    );
};
