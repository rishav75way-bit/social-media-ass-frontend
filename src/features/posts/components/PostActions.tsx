import { Heart, MessageCircle } from 'lucide-react';
import { cn, formatNumber } from '@lib/utils';

interface PostActionsProps {
    isLiked: boolean;
    likesCount: number;
    commentsCount: number;
    onLike: () => void;
    onCommentToggle: () => void;
}


export const PostActions = ({
    isLiked,
    likesCount,
    commentsCount,
    onLike,
    onCommentToggle,
}: PostActionsProps) => {
    return (
        <div className="flex items-center gap-4 px-4 py-3 border-t border-secondary-50/50">
            <button
                className={cn(
                    'flex items-center gap-2 group transition-colors',
                    isLiked ? 'text-red-500' : 'text-secondary-500 hover:text-red-500'
                )}
                onClick={onLike}
            >
                <div
                    className={cn(
                        'p-2 rounded-full transition-colors',
                        isLiked ? 'bg-red-50' : 'group-hover:bg-red-50'
                    )}
                >
                    <Heart
                        size={20}
                        fill={isLiked ? 'currentColor' : 'none'}
                        className={cn(isLiked && 'animate-in zoom-in-75')}
                    />
                </div>
                <span className="text-sm font-bold">{formatNumber(likesCount)}</span>
            </button>

            <button
                className="flex items-center gap-2 group text-secondary-500 hover:text-primary-600 transition-colors"
                onClick={onCommentToggle}
            >
                <div className="p-2 rounded-full group-hover:bg-primary-50 transition-colors">
                    <MessageCircle size={20} />
                </div>
                <span className="text-sm font-bold">{formatNumber(commentsCount)}</span>
            </button>
        </div>
    );
};
