import { useEffect, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch } from '@store/hooks';
import { createPost } from '../posts';
import { postSchema, type PostFormData } from '@lib/validators';
import { Button } from '@components/ui/Button/Button';
import { Textarea } from '@components/ui/Textarea/Textarea';
import { Card, CardBody } from '@components/ui/Card/Card';
import { Image as ImageIcon, Video } from 'lucide-react';

import { useToast } from '@/context/ToastContext';
import { getErrorMessage } from '@lib/errorUtils';

type MediaPreview = {
    key: string;
    file: File;
    isVideo: boolean;
    previewUrl: string;
};

type MediaPreviewItemProps = {
    preview: MediaPreview;
    onRemove: (file: File) => void;
};

const MediaPreviewItem = ({ preview, onRemove }: MediaPreviewItemProps) => {
    const handleRemove = () => onRemove(preview.file);

    return (
        <div className="relative group">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-secondary-100 border border-secondary-200">
                {preview.isVideo ? (
                    <div className="w-full h-full flex items-center justify-center bg-secondary-900">
                        <Video className="text-white" size={24} />
                    </div>
                ) : (
                    <img
                        src={preview.previewUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                    />
                )}
            </div>
            <button
                type="button"
                onClick={handleRemove}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ImageIcon size={12} />
            </button>
        </div>
    );
};

const getFileKey = (file: File): string => {
    return `${file.name}-${file.size}-${file.type}-${file.lastModified}`;
};

export const CreatePost = () => {
    const dispatch = useAppDispatch();
    const { showToast } = useToast();
    const mediaInputRef = useRef<HTMLInputElement | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { isSubmitting },
        setValue,
        watch,
    } = useForm<PostFormData>({
        resolver: zodResolver(postSchema),
    });

    const media = watch('media') || [];
    const mediaPreviews: MediaPreview[] = useMemo(() => {
        return media.map((file) => ({
            key: getFileKey(file),
            file,
            isVideo: file.type.startsWith('video/'),
            previewUrl: URL.createObjectURL(file),
        }));
    }, [media]);

    useEffect(() => {
        return () => {
            mediaPreviews.forEach((preview) => URL.revokeObjectURL(preview.previewUrl));
        };
    }, [mediaPreviews]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setValue('media', files);
    };

    const openMediaPicker = () => {
        mediaInputRef.current?.click();
    };

    const removeMedia = (fileToRemove: File) => {
        setValue(
            'media',
            media.filter((file) => file !== fileToRemove)
        );
    };

    const onSubmit = async (data: PostFormData) => {
        try {
            const formData = new FormData();
            formData.append('content', data.content);
            if (data.media) {
                data.media.forEach((file) => formData.append('media', file));
            }

            await dispatch(createPost(formData)).unwrap();
            showToast('Post created successfully!', 'success');
            reset();
        } catch (error: unknown) {
            showToast(getErrorMessage(error, 'Failed to create post'), 'error');
        }
    };

    return (
        <Card className="border-secondary-200/60 shadow-lg shadow-secondary-200/20 overflow-visible">
            <CardBody>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <Textarea
                                placeholder="What's on your mind?"
                                className="!min-h-[100px] border-none !bg-secondary-50/50 focus:!bg-white px-0"
                                {...register('content')}
                            />
                        </div>
	                    </div>

                    {mediaPreviews.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {mediaPreviews.map((preview) => (
                                <MediaPreviewItem key={preview.key} preview={preview} onRemove={removeMedia} />
                            ))}
                        </div>
                    )}

	                    <div className="flex items-center justify-between pt-2 border-t border-secondary-100">
                        <div className="flex gap-2">
                            <input
                                type="file"
                                id="media-upload"
                                ref={mediaInputRef}
                                multiple
                                accept="image/*,video/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <button
                                type="button"
                                onClick={openMediaPicker}
                                className="flex items-center gap-2 px-3 py-2 rounded-xl text-secondary-600 hover:bg-secondary-50 transition-colors"
                                title="Add Media"
                            >
                                <ImageIcon size={20} className="text-blue-500" />
                                <span className="text-sm font-bold hidden sm:inline text-secondary-700">Photo / Video</span>
                            </button>
                        </div>

                        <Button type="submit" isLoading={isSubmitting} size="md" className="rounded-full shadow-md shadow-primary-500/20">
                            Post Something
                        </Button>
                    </div>
                </form>
            </CardBody>
        </Card>
    );
};
