import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { ProfileState, User, ApiResponse } from '@/types';
import api from '@lib/api';
import { getApiErrorMessage } from '@lib/errorUtils';


export const profileService = {
    getProfile: (userId: string) => api.get<ApiResponse<User & { isFollowing: boolean; postsCount: number }>>(`/profile/${userId}`),
    updateProfile: (data: FormData) => api.patch<ApiResponse<User>>('/profile/update', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    followUser: (userId: string) => api.post<ApiResponse<{ isFollowing: boolean }>>(`/profile/${userId}/follow`),
};


const initialState: ProfileState = {
    profile: null,
    isLoading: false,
    error: null,
    isFollowing: false,
};

export const fetchProfile = createAsyncThunk(
    'profile/fetch',
    async (userId: string, { rejectWithValue }) => {
        try {
            const response = await profileService.getProfile(userId);
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to fetch profile'));
        }
    }
);

export const updateProfile = createAsyncThunk(
    'profile/update',
    async (data: FormData, { rejectWithValue }) => {
        try {
            const response = await profileService.updateProfile(data);
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to update profile'));
        }
    }
);

export const followUser = createAsyncThunk(
    'profile/follow',
    async (userId: string, { rejectWithValue }) => {
        try {
            const response = await profileService.followUser(userId);
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Failed to follow user'));
        }
    }
);

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        clearProfile: (state) => {
            state.profile = null;
            state.isFollowing = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.profile = action.payload;
                state.isFollowing = action.payload.isFollowing;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile = { ...state.profile, ...action.payload };
                }
            })
            .addCase(followUser.fulfilled, (state, action) => {
                state.isFollowing = action.payload.isFollowing;
                if (state.profile) {
                    state.profile.followersCount += action.payload.isFollowing ? 1 : -1;
                }
            });
    },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
