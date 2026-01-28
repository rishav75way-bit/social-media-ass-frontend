import { Avatar } from '@components/ui/Avatar/Avatar';
import { Button } from '@components/ui/Button/Button';
import { formatNumber } from '@lib/utils';
import type { User } from '@/types';

type ProfileStatProps = {
    label: string;
    value: number;
};

const ProfileStat = ({ label, value }: ProfileStatProps) => {
    return (
        <div className="text-center sm:text-left">
            <span className="block text-xl font-black text-secondary-900">{formatNumber(value)}</span>
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider">{label}</span>
        </div>
    );
};

interface ProfileHeaderProps {
    profile: User & { postsCount: number; followersCount: number; followingCount: number };
    isOwnProfile: boolean;
    isFollowing: boolean;
    onFollowToggle: () => void;
    onEditProfile: () => void;
}

export const ProfileHeader = ({
    profile,
    isOwnProfile,
    isFollowing,
    onFollowToggle,
    onEditProfile
}: ProfileHeaderProps) => {
    const stats: ProfileStatProps[] = [
        { label: 'Posts', value: profile.postsCount },
        { label: 'Followers', value: profile.followersCount },
        { label: 'Following', value: profile.followingCount },
    ];

    return (
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-secondary-200/20 border border-secondary-100">
            <div className="flex flex-col items-center sm:items-start sm:flex-row sm:gap-6">
                <Avatar
                    src={profile.avatar}
                    name={profile.fullName}
                    size="xxl"
                    className="w-32 h-32 md:w-40 md:h-40 ring-8 ring-white shadow-lg"
                />

                <div className="mt-4 sm:mt-10 flex-1 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-black text-secondary-900 tracking-tight">
                                {profile.fullName}
                            </h1>
                            <p className="text-secondary-500 font-bold">@{profile.username}</p>
                        </div>

                        <div className="flex justify-center sm:justify-start">
                            {isOwnProfile ? (
                                <Button variant="outline" className="rounded-full px-8" onClick={onEditProfile}>
                                    Edit Profile
                                </Button>
                            ) : (
                                <Button
                                    variant={isFollowing ? 'outline' : 'primary'}
                                    onClick={onFollowToggle}
                                    className="rounded-full px-8 min-w-[120px]"
                                >
                                    {isFollowing ? 'Unfollow' : 'Follow'}
                                </Button>
                            )}
                        </div>
                    </div>

                    {profile.bio && (
                        <p className="mt-4 text-secondary-700 font-medium leading-relaxed max-w-2xl">
                            {profile.bio}
                        </p>
                    )}

                    <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-4 md:gap-8 border-t border-secondary-50 pt-6">
                        {stats.map((stat) => (
                            <ProfileStat key={stat.label} label={stat.label} value={stat.value} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
