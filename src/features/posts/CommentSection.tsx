import { useState, useEffect } from 'react';
import { useAppDispatch } from '@store/hooks';
import { addComment, postsService } from '../posts';
import { Avatar } from '@components/ui/Avatar/Avatar';
import { Button } from '@components/ui/Button/Button';
import { formatDate } from '@lib/utils';
import type { Comment } from '@/types';
import { getErrorMessage } from '@lib/errorUtils';

interface CommentSectionProps {
    postId: string;
}

import { useToast } from '@/context/ToastContext';

export const CommentSection = ({ postId }: CommentSectionProps) => {
    const dispatch = useAppDispatch();
    const { showToast } = useToast();
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const response = await postsService.getComments(postId);
                setComments(response.data.data);
            } catch (error: unknown) {
                console.error('Failed to fetch comments', error);
            }
        };
        fetchComments();
    }, [postId]);

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        if (!newComment.trim() || isLoading) return;

        setIsLoading(true);
        try {
            const result = await dispatch(addComment({ postId, data: { content: newComment } })).unwrap();
            setComments((prev) => [...prev, result.comment]);
            showToast('Comment added!', 'success');
            setNewComment('');
        } catch (error: unknown) {
            showToast(getErrorMessage(error, 'Failed to add comment'), 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCommentChange: React.ChangeEventHandler<HTMLTextAreaElement> = (e) => {
        setNewComment(e.target.value);
    };

    const handleKeyDown: React.KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            void handleSubmit(e);
        }
    };

    const isSubmitDisabled = isLoading || newComment.trim().length === 0;

    return (
        <div className="p-4 border-t border-secondary-50 bg-secondary-50/30">
            <div className="space-y-4 mb-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3 animate-in fade-in slide-in-from-left-2 transition-all">
                        <Avatar src={comment.user.avatar} name={comment.user.fullName} size="sm" />
                        <div className="flex-1">
                            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-secondary-100 shadow-sm inline-block max-w-full">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-sm font-bold text-secondary-900">{comment.user.fullName}</span>
                                    <span className="text-[10px] font-bold text-secondary-400">{formatDate(comment.createdAt)}</span>
                                </div>
                                <p className="text-sm text-secondary-700 leading-snug">{comment.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <form className="flex gap-2 items-end pt-2" onSubmit={handleSubmit}>
                <div className="flex-1 relative">
                    <textarea
                        className="w-full bg-white border border-secondary-200 rounded-2xl px-4 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-50 transition-all resize-none min-h-[44px]"
                        placeholder="Write a comment..."
                        rows={1}
                        value={newComment}
                        onChange={handleCommentChange}
                        disabled={isLoading}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <Button size="sm" type="submit" isLoading={isLoading} disabled={isSubmitDisabled} className="rounded-xl h-[44px]">
                    Post
                </Button>
            </form>
        </div>
    );
};
