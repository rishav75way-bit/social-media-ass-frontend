import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User, ApiResponse } from '@/types';
import type { LoginFormData, RegisterFormData } from '@lib/validators';
import api from '@lib/api';
import { getApiErrorMessage } from '@lib/errorUtils';


export const authService = {
    login: (data: LoginFormData) => api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', data),
    register: (data: RegisterFormData) => api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', data),
    logout: () => api.post<ApiResponse<void>>('/auth/logout'),
};


const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

export const login = createAsyncThunk(
    'auth/login',
    async (credentials: LoginFormData, { rejectWithValue }) => {
        try {
            const response = await authService.login(credentials);
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Login failed'));
        }
    }
);

export const register = createAsyncThunk(
    'auth/register',
    async (data: RegisterFormData, { rejectWithValue }) => {
        try {
            const response = await authService.register(data);
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
            return response.data.data;
        } catch (error: unknown) {
            return rejectWithValue(getApiErrorMessage(error, 'Registration failed'));
        }
    }
);

export const logout = createAsyncThunk('auth/logout', async () => {
    try {
        await authService.logout();
    } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
});

export const initializeAuth = createAsyncThunk('auth/initialize', async (_, { rejectWithValue }) => {
    try {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (!token || !userStr) throw new Error('No session');

        const user: User = JSON.parse(userStr);
        return { user, token };
    } catch (error: unknown) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return rejectWithValue('Session expired');
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        updateUser: (state, action: PayloadAction<Partial<User>>) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
                localStorage.setItem('user', JSON.stringify(state.user));
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            .addCase(register.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(register.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
            })
            .addCase(initializeAuth.fulfilled, (state, action) => {
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(initializeAuth.rejected, (state) => {
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            });
    },
});

export const { clearError, updateUser } = authSlice.actions;
export default authSlice.reducer;
