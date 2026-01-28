import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { fetchPosts } from '../posts';
import { PostCard } from './PostCard';
import { CreatePost } from './CreatePost';
import { Skeleton } from '@components/ui/Skeleton/Skeleton';
import { useIntersectionObserver } from '@hooks/useIntersectionObserver';
import type { RootState } from '@store/store';
import type { Post } from '@/types';

export const FeedPage = () => {
    const dispatch = useAppDispatch();
    const { posts, isLoading, hasMore, page } = useAppSelector((state: RootState) => state.posts);
    const [lastPostRef, isIntersecting] = useIntersectionObserver({ threshold: 0.5 });
    const lastPostId = posts.length > 0 ? posts[posts.length - 1].id : null;
    const showLoadingSkeleton = isLoading;
    const showEndMessage = !hasMore && posts.length > 0;
    const showEmptyState = posts.length === 0 && !isLoading;

    useEffect(() => {
        if (page === 1) {
            dispatch(fetchPosts(1));
        }
    }, [dispatch, page]);

    useEffect(() => {
        if (isIntersecting && !isLoading && hasMore) {
            dispatch(fetchPosts(page));
        }
    }, [isIntersecting, isLoading, hasMore, page, dispatch]);

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            <div className="space-y-6">
                <CreatePost />

                <div className="space-y-6">
                    {posts.map((post: Post) => (
                        <div key={post.id} ref={post.id === lastPostId ? lastPostRef : null}>
                            <PostCard post={post} />
                        </div>
                    ))}

                    {showLoadingSkeleton && (
                        <div className="space-y-6">
                            <Skeleton width="100%" height={240} className="rounded-2xl" count={2} />
                        </div>
                    )}

                    {showEndMessage && (
                        <p className="text-center text-secondary-500 font-medium py-8">
                            ✨ You've reached the end of the feed
                        </p>
                    )}

                    {showEmptyState && (
                        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-secondary-200">
                            <p className="text-secondary-500 font-bold text-lg">No posts yet. Be the first to share something!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
