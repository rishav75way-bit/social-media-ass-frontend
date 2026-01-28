import axios from 'axios';
import type { ApiError } from '@/types';

export const isErrorWithMessage = (error: unknown): error is { message: string } => {
    return (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as { message: unknown }).message === 'string'
    );
};

export const getErrorMessage = (error: unknown, fallback: string = 'An unknown error occurred'): string => {
    if (typeof error === 'string') {
        return error;
    }
    if (isErrorWithMessage(error)) {
        return error.message;
    }
    return fallback;
};

export const getApiErrorMessage = (error: unknown, fallback: string = 'Request failed'): string => {
    if (axios.isAxiosError<ApiError>(error)) {
        const message = error.response?.data?.message;
        if (typeof message === 'string' && message.trim().length > 0) {
            return message;
        }
    }
    return getErrorMessage(error, fallback);
};
