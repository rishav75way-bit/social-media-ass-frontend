import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { fetchProfile, followUser, clearProfile } from '../profile';
import { fetchPosts, resetPosts } from '../posts';
import { PostCard } from '../posts/PostCard';
import { Skeleton } from '@components/ui/Skeleton/Skeleton';
import type { RootState } from '@store/store';
import type { Post } from '@/types';
import { ProfileHeader } from './components/ProfileHeader';
import { EditProfileModal } from './components/EditProfileModal';

export const ProfilePage = () => {
    const { userId } = useParams<{ userId: string }>();
    const dispatch = useAppDispatch();
    const { user: currentUser } = useAppSelector((state: RootState) => state.auth);
    const { profile, isLoading, isFollowing } = useAppSelector((state: RootState) => state.profile);
    const { posts, isLoading: isPostsLoading } = useAppSelector((state: RootState) => state.posts);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const isOwnProfile = currentUser?.id === userId;
    const userPosts = userId ? posts.filter((p: Post) => p.userId === userId) : [];
    const showNoPostsState = !isPostsLoading && userPosts.length === 0;
    const openEditModal = () => setIsEditModalOpen(true);
    const closeEditModal = () => setIsEditModalOpen(false);

    useEffect(() => {
        if (userId) {
            dispatch(fetchProfile(userId));
            dispatch(resetPosts());
            dispatch(fetchPosts(1));
        }

        return () => {
            dispatch(clearProfile());
        };
    }, [userId, dispatch]);

    const handleFollowToggle = () => {
        if (userId) {
            dispatch(followUser(userId));
        }
    };

    if (isLoading && !profile) {
        return (
            <div className="min-h-screen bg-secondary-50 py-8">
                <div className="container px-4 space-y-8">
                    <div className="bg-white rounded-3xl p-8 shadow-sm">
                        <div className="flex flex-col items-center sm:items-start sm:flex-row sm:gap-6">
                            <Skeleton circle width={128} height={128} />
                            <div className="mt-8 flex-1 space-y-4">
                                <Skeleton width={250} height={32} />
                                <Skeleton width={150} height={20} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-secondary-50 pb-20 pt-8">
            <div className="container px-4">
                <ProfileHeader
                    profile={profile}
                    isOwnProfile={isOwnProfile}
                    isFollowing={isFollowing}
                    onFollowToggle={handleFollowToggle}
                    onEditProfile={openEditModal}
                />

                <div className="mt-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-black text-secondary-900 tracking-tight">Recent Posts</h2>
                        <div className="h-0.5 flex-1 bg-secondary-200/50 mx-4 rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {userPosts.map((post: Post) => (
                            <PostCard key={post.id} post={post} />
                        ))}

                        {isPostsLoading && <Skeleton width="100%" height={200} count={3} className="rounded-2xl" />}

                        {showNoPostsState && (
                            <div className="col-span-full py-16 bg-white rounded-3xl border-2 border-dashed border-secondary-200 text-center">
                                <p className="text-secondary-400 font-bold">This user hasn't posted anything yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {isOwnProfile && profile && (
                <EditProfileModal
                    user={profile}
                    isOpen={isEditModalOpen}
                    onClose={closeEditModal}
                />
            )}
        </div>
    );
};
