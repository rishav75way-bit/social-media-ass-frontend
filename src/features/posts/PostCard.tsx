import { memo, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { likePost, deletePost } from '../posts';
import type { Post } from '@/types';
import { CommentSection } from '@features/posts/CommentSection';
import { Card, CardBody } from '@components/ui/Card/Card';
import { useToast } from '@/context/ToastContext';
import { DeleteConfirmModal } from '@components/ui/DeleteConfirmModal';
import { PostHeader } from './components/PostHeader';
import { PostMedia } from './components/PostMedia';
import { PostActions } from './components/PostActions';
import { getErrorMessage } from '@lib/errorUtils';

interface PostCardProps {
    post: Post;
}

export const PostCard = memo(({ post }: PostCardProps) => {
    const dispatch = useAppDispatch();
    const { user: currentUser } = useAppSelector((state) => state.auth);
    const { showToast } = useToast();
    const [showComments, setShowComments] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const isOwnPost = currentUser?.id === post.userId;

    const handleLike = useCallback(async () => {
        try {
            await dispatch(likePost(post.id)).unwrap();
            showToast(post.isLiked ? 'Unliked post' : 'Liked post', 'success');
        } catch (error: unknown) {
            showToast(getErrorMessage(error, 'Failed to like post'), 'error');
        }
    }, [dispatch, post.id, post.isLiked, showToast]);

    const handleDelete = async () => {
        setShowMenu(false);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        setIsDeleting(true);
        try {
            await dispatch(deletePost(post.id)).unwrap();
            showToast('Post deleted successfully', 'success');
            setShowDeleteModal(false);
        } catch (error: unknown) {
            showToast(getErrorMessage(error, 'Failed to delete post'), 'error');
        } finally {
            setIsDeleting(false);
        }
    };

    const toggleComments = () => setShowComments((prev) => !prev);
    const toggleMenu = () => setShowMenu((prev) => !prev);
    const closeDeleteModal = () => setShowDeleteModal(false);

    return (
        <Card className="hover:border-secondary-300 shadow-sm hover:shadow-md transition-all duration-300">
            <CardBody className="p-0">
                <PostHeader
                    user={post.user}
                    userId={post.userId}
                    createdAt={post.createdAt}
                    isOwnPost={isOwnPost}
                    showMenu={showMenu}
                    onMenuToggle={toggleMenu}
                    onDelete={handleDelete}
                />

                <div className="px-4 pb-4">
                    <p className="text-secondary-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                </div>

                <PostMedia media={post.media || []} />

                <PostActions
                    isLiked={post.isLiked}
                    likesCount={post.likesCount}
                    commentsCount={post.commentsCount}
                    onLike={handleLike}
                    onCommentToggle={toggleComments}
                />

                {showComments && <CommentSection postId={post.id} />}
            </CardBody>

            <DeleteConfirmModal
                isOpen={showDeleteModal}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                isDeleting={isDeleting}
            />
        </Card>
    );
});

PostCard.displayName = 'PostCard';
