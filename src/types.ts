export interface User {
    id: string;
    username: string;
    email: string;
    fullName: string;
    avatar?: string;
    bio?: string;
    coverPhoto?: string;
    followersCount: number;
    followingCount: number;
    postsCount: number;
    createdAt: string;
}

export interface Post {
    id: string;
    userId: string;
    user: User;
    content: string;
    media?: PostMedia[];
    likesCount: number;
    commentsCount: number;
    isLiked: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface PostMedia {
    id: string;
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
}

export interface Comment {
    id: string;
    postId: string;
    userId: string;
    user: User;
    content: string;
    createdAt: string;
}

export interface Notification {
    id: string;
    type: 'like' | 'comment' | 'follow';
    sender: {
        _id: string;
        username: string;
        fullName: string;
    };
    post?: {
        _id: string;
        content: string;
    } | null;
    read: boolean;
    createdAt: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface PostsState {
    posts: Post[];
    currentPost: Post | null;
    isLoading: boolean;
    error: string | null;
    hasMore: boolean;
    page: number;
}

export interface ProfileState {
    profile: User | null;
    isLoading: boolean;
    error: string | null;
    isFollowing: boolean;
}

export interface NotificationsState {
    notifications: Notification[];
    unreadCount: number;
    isLoading: boolean;
    error: string | null;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    totalPages: number;
    totalCount: number;
    hasMore: boolean;
}
