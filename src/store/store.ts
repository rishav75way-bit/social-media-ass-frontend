import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@features/auth';
import postsReducer from '@features/posts';
import profileReducer from '@features/profile';
import notificationsReducer from '@features/notifications';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        posts: postsReducer,
        profile: profileReducer,
        notifications: notificationsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
