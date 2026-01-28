import { cn } from '@lib/utils';
import { isVideoFile, getMediaGridClass } from '@lib/mediaHelpers';
import type { PostMedia as MediaType } from '@/types';

interface PostMediaProps {
    media: MediaType[];
}


export const PostMedia = ({ media }: PostMediaProps) => {
    const mediaCount = media.length;

    if (mediaCount === 0) return null;

    return (
        <div className={cn('grid gap-1 px-1 mb-4', getMediaGridClass(mediaCount))}>
            {media.map((item) => {
                const isVideo = isVideoFile(item.url);

                return (
                    <div
                        key={item.id}
                        className="aspect-square relative overflow-hidden rounded-xl bg-secondary-100 ring-1 ring-inset ring-black/5"
                    >
                        {isVideo ? (
                            <video
                                src={item.url}
                                controls
                                className="w-full h-full object-cover"
                                preload="metadata"
                            />
                        ) : (
                            <img
                                src={item.url}
                                alt="Post content"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};
