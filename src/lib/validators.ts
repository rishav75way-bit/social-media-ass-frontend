import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
    username: z
        .string()
        .min(3, 'Username must be at least 3 characters')
        .max(20, 'Username must be at most 20 characters')
        .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
    email: z.string().email('Invalid email address'),
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

export const postSchema = z.object({
    content: z
        .string()
        .min(1, 'Post content cannot be empty')
        .max(500, 'Post content must be at most 500 characters'),
    media: z.array(z.instanceof(File)).max(4, 'You can upload at most 4 files').optional(),
});

export const commentSchema = z.object({
    content: z
        .string()
        .min(1, 'Comment cannot be empty')
        .max(200, 'Comment must be at most 200 characters'),
});

export const profileUpdateSchema = z.object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    bio: z.string().max(160, 'Bio must be at most 160 characters').optional(),
    avatar: z.instanceof(File).optional(),
    coverPhoto: z.instanceof(File).optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type PostFormData = z.infer<typeof postSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
export type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;
