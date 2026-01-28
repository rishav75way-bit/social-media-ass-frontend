import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { register as registerUser, clearError } from '../auth';
import { registerSchema, type RegisterFormData } from '@lib/validators';
import { Input } from '@components/ui/Input/Input';
import { Button } from '@components/ui/Button/Button';
import { Card, CardHeader, CardBody, CardFooter } from '@components/ui/Card/Card';
import { useEffect } from 'react';
import type { RootState } from '@store/store';
import { useToast } from '@/context/ToastContext';

export const RegisterPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { isLoading, error, isAuthenticated } = useAppSelector((state: RootState) => state.auth);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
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

    const onSubmit = async (data: RegisterFormData) => {
        try {
            await dispatch(registerUser(data)).unwrap();
            showToast('Registration successful! Please login.', 'success');
            navigate('/login');
        } catch (err: unknown) {

        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary-50 p-4">
            <div className="w-full max-w-[420px]">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-black text-primary-600 tracking-tight mb-2">SocialHub</h1>
                    <p className="text-secondary-500 font-medium">Join the community today.</p>
                </div>

                <Card className="shadow-xl shadow-primary-500/5">
                    <CardHeader className="text-center pb-2">
                        <h2 className="text-2xl font-bold text-secondary-900">Create Account</h2>
                        <p className="text-sm text-secondary-500">It's quick and easy.</p>
                    </CardHeader>
                    <CardBody>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                error={errors.fullName?.message}
                                {...register('fullName')}
                            />
                            <Input
                                label="Email"
                                type="email"
                                placeholder="name@example.com"
                                error={errors.email?.message}
                                {...register('email')}
                            />
                            <Input
                                label="Username"
                                placeholder="johndoe"
                                error={errors.username?.message}
                                {...register('username')}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                error={errors.password?.message}
                                {...register('password')}
                            />
                            <Input
                                label="Confirm Password"
                                type="password"
                                placeholder="••••••••"
                                error={errors.confirmPassword?.message}
                                {...register('confirmPassword')}
                            />

                            <Button type="submit" fullWidth isLoading={isLoading} size="lg">
                                Sign Up
                            </Button>
                        </form>
                    </CardBody>
                    <CardFooter className="text-center text-sm font-medium text-secondary-500">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-600 hover:text-primary-700 underline underline-offset-4">
                            Sign In
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};
