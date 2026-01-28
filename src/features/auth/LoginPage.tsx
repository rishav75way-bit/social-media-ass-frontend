import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { login, clearError } from '../auth';
import { loginSchema, type LoginFormData } from '@lib/validators';
import { Input } from '@components/ui/Input/Input';
import { Button } from '@components/ui/Button/Button';
import { Card, CardHeader, CardBody, CardFooter } from '@components/ui/Card/Card';
import { useEffect } from 'react';
import type { RootState } from '@store/store';

import { useToast } from '@/context/ToastContext';

export const LoginPage = () => {
    const dispatch = useAppDispatch();
    const { showToast } = useToast();
    const { isLoading, error, isAuthenticated } = useAppSelector((state: RootState) => state.auth);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    useEffect(() => {
        return () => {
            dispatch(clearError());
        };
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            showToast(error, 'error');
        }
    }, [error, showToast]);

    if (isAuthenticated) return <Navigate to="/" replace />;

    const onSubmit = async (data: LoginFormData) => {
        try {
            await dispatch(login(data)).unwrap();
            showToast('Welcome back!', 'success');
        } catch (err: unknown) {

        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary-50 p-4">
            <div className="w-full max-w-[420px]">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-black text-primary-600 tracking-tight mb-2">SocialHub</h1>
                    <p className="text-secondary-500 font-medium">Connect with the world around you.</p>
                </div>

                <Card className="shadow-xl shadow-primary-500/5">
                    <CardHeader className="text-center pb-2">
                        <h2 className="text-2xl font-bold text-secondary-900">Welcome Back</h2>
                        <p className="text-sm text-secondary-500">Sign in to your account</p>
                    </CardHeader>
                    <CardBody>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <Input
                                label="Email Address"
                                placeholder="name@example.com"
                                error={errors.email?.message}
                                {...register('email')}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                error={errors.password?.message}
                                {...register('password')}
                            />

                            {error && (
                                <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium animate-in fade-in slide-in-from-top-1">
                                    {error}
                                </div>
                            )}

                            <Button type="submit" fullWidth isLoading={isLoading} size="lg">
                                Sign In
                            </Button>
                        </form>
                    </CardBody>
                    <CardFooter className="text-center text-sm font-medium text-secondary-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-primary-600 hover:text-primary-700 underline underline-offset-4">
                            Create one
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};
