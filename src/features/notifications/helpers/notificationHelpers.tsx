import { Heart, MessageCircle, UserPlus } from 'lucide-react';

type NotificationType = 'like' | 'comment' | 'follow';


export const getNotificationIcon = (type: NotificationType) => {
    const iconMap = {
        like: <Heart size={16} className="text-red-500 fill-red-500" />,
        comment: <MessageCircle size={16} className="text-blue-500 fill-blue-500" />,
        follow: <UserPlus size={16} className="text-green-500" />,
    };

    return iconMap[type] || <Heart size={16} />;
};


export const getNotificationMessage = (type: NotificationType): string => {
    const messageMap = {
        like: 'liked your post',
        comment: 'commented on your post',
        follow: 'started following you',
    };

    return messageMap[type] || '';
};
