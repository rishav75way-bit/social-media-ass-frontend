
export const isVideoFile = (url: string): boolean => {
    return /\.(mp4|mov|avi|webm|mkv)$/i.test(url);
};


export const getMediaGridClass = (count: number): string => {
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-2';
    return 'grid-cols-2 lg:grid-cols-3';
};
