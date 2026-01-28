import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PostsState, Post, ApiResponse, PaginatedResponse, Comment } from '@/types';
import type { CommentFormData } from '@lib/validators';
import api from '@lib/api';
import { getApiErrorMessage } from '@lib/errorUtils';


export const postsService = {
    getPosts: (page: number) => api.get<ApiResponse<PaginatedResponse<Post>>>(`/posts?page=${page}`),
    createPost: (data: FormData) => api.post<ApiResponse<Post>>('/posts', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    deletePost: (id: string) => api.delete<ApiResponse<null>>(`/posts/${id}`),
    likePost: (id: string) => api.post<ApiResponse<{ likesCount: number; isLiked: boolean }>>(`/posts/${id}/like`),
    getComments: (postId: string) => api.get<ApiResponse<Comment[]>>(`/posts/${postId}/comments`),
    addComment: (postId: string, data: CommentFormData) => api.post<ApiResponse<Comment>>(`/posts/${postId}/comments`, data),
};


const initialState: PostsState = {
    posts: [],
    currentPost: null,
    isLoading: false,
    error: null,
    hasMore: true,
    page: 1,
};

export const fetchPosts = createAsyncThunk(
    'posts/fetchAll',
    async (page: number, { rejectWithValue }) => {
        try {
            const response = await postsService.getPosts(page);
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to fetch posts'));
        }
    }
);

export const createPost = createAsyncThunk(
    'posts/create',
    async (data: FormData, { rejectWithValue }) => {
        try {
            const response = await postsService.createPost(data);
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to create post'));
        }
    }
);

export const deletePost = createAsyncThunk(
    'posts/delete',
    async (id: string, { rejectWithValue }) => {
        try {
            await postsService.deletePost(id);
            return id;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to delete post'));
        }
    }
);

export const likePost = createAsyncThunk(
    'posts/like',
    async (id: string, { rejectWithValue }) => {
        try {
            const response = await postsService.likePost(id);
            return { id, ...response.data.data };
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to like post'));
        }
    }
);

export const addComment = createAsyncThunk(
    'posts/addComment',
    async ({ postId, data }: { postId: string; data: CommentFormData }, { rejectWithValue }) => {
        try {
            const response = await postsService.addComment(postId, data);
            return { postId, comment: response.data.data };
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to add comment'));
        }
    }
);

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        resetPosts: (state) => {
            state.posts = [];
            state.page = 1;
            state.hasMore = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.isLoading = false;
                const newPosts = action.payload.data;

                if (state.page === 1) {
                    state.posts = newPosts;
                } else {
                    const existingIds = new Set(state.posts.map(p => p.id));
                    const uniqueNewPosts = newPosts.filter(p => !existingIds.has(p.id));
                    state.posts = [...state.posts, ...uniqueNewPosts];
                }
                state.hasMore = action.payload.hasMore;
                state.page += 1;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            .addCase(createPost.fulfilled, (state, action) => {
                state.posts.unshift(action.payload);
            })
            .addCase(deletePost.fulfilled, (state, action) => {
                state.posts = state.posts.filter(p => p.id !== action.payload);
            })
            .addCase(likePost.pending, (state, action) => {
                const post = state.posts.find((p) => p.id === action.meta.arg);
                if (post) {
                    post.isLiked = !post.isLiked;
                    post.likesCount += post.isLiked ? 1 : -1;
                }
            })
            .addCase(likePost.rejected, (state, action) => {
                const post = state.posts.find((p) => p.id === action.meta.arg);
                if (post) {
                    post.isLiked = !post.isLiked;
                    post.likesCount += post.isLiked ? 1 : -1;
                }
            })
            .addCase(addComment.fulfilled, (state, action) => {
                const post = state.posts.find((p) => p.id === action.payload.postId);
                if (post) {
                    post.commentsCount += 1;
                }
            });
    },
});

export const { resetPosts } = postsSlice.actions;
export default postsSlice.reducer;
