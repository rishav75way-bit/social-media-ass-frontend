import { Link } from 'react-router-dom';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import { UserAvatar } from '@components/ui/UserAvatar/UserAvatar';
import { formatDate } from '@lib/utils';
import type { User } from '@/types';

interface PostHeaderProps {
    user: User;
    userId: string;
    createdAt: string;
    isOwnPost: boolean;
    showMenu: boolean;
    onMenuToggle: () => void;
    onDelete: () => void;
}


export const PostHeader = ({
    user,
    userId,
    createdAt,
    isOwnPost,
    showMenu,
    onMenuToggle,
    onDelete,
}: PostHeaderProps) => {
    return (
        <div className="p-3 flex items-center justify-between">
            <Link to={`/profile/${userId}`} className="flex items-center gap-2 group">
                <UserAvatar
                    name={user.fullName}
                    size="sm"
                    className="ring-offset-1 group-hover:ring-primary-100 transition-all"
                />
                <div>
                    <h3 className="font-bold text-sm text-secondary-900 group-hover:text-primary-600 transition-colors leading-tight">
                        {user.fullName}
                    </h3>
                    <p className="text-xs font-semibold text-secondary-400">
                        @{user.username} • {formatDate(createdAt)}
                    </p>
                </div>
            </Link>

            {isOwnPost && (
                <div className="relative">
                    <button
                        onClick={onMenuToggle}
                        className="p-2 rounded-xl text-secondary-400 hover:bg-secondary-50 transition-colors"
                    >
                        <MoreHorizontal size={20} />
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-secondary-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                            <button
                                onClick={onDelete}
                                className="w-full px-4 py-2 text-left text-sm font-bold text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                            >
                                <Trash2 size={16} />
                                Delete Post
                            </button>
                            <button
                                onClick={onMenuToggle}
                                className="w-full px-4 py-2 text-left text-sm font-bold text-secondary-600 hover:bg-secondary-50 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
