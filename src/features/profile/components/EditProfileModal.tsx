import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '@components/ui/Modal/Modal';
import { Button } from '@components/ui/Button/Button';
import { Input } from '@components/ui/Input/Input';
import { Textarea } from '@components/ui/Textarea/Textarea';
import { profileUpdateSchema, type ProfileUpdateFormData } from '@lib/validators';
import { useAppDispatch } from '@store/hooks';
import { updateProfile } from '../../profile';
import { useToast } from '@/context/ToastContext';
import type { User } from '@/types';
import { getErrorMessage } from '@lib/errorUtils';

interface EditProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User;
}

export const EditProfileModal = ({ isOpen, onClose, user }: EditProfileModalProps) => {
    const dispatch = useAppDispatch();
    const { showToast } = useToast();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ProfileUpdateFormData>({
        resolver: zodResolver(profileUpdateSchema),
        defaultValues: {
            fullName: user.fullName,
            bio: user.bio ?? '',
        },
    });

    const onSubmit = async (data: ProfileUpdateFormData) => {
        try {
            const formData = new FormData();
            formData.append('fullName', data.fullName);
            formData.append('bio', data.bio || '');

            await dispatch(updateProfile(formData)).unwrap();
            showToast('Profile updated successfully!', 'success');
            onClose();
        } catch (error: unknown) {
            showToast(getErrorMessage(error, 'Failed to update profile'), 'error');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                />

                <Textarea
                    label="Bio"
                    placeholder="Tell us about yourself"
                    error={errors.bio?.message}
                    className="min-h-[100px]"
                    {...register('bio')}
                />

                <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" type="button" onClick={onClose} className="rounded-xl">
                        Cancel
                    </Button>
                    <Button type="submit" isLoading={isSubmitting} className="rounded-xl px-8">
                        Save Changes
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
