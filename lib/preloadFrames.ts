export const TOTAL_FRAMES = 181;

export const getFramePath = (index: number): string => {
    const paddedIndex = index.toString().padStart(3, '0');
    return `/frames/ezgif-frame-${paddedIndex}.jpg`;
};

// Cache for preloaded images
const imageCache: HTMLImageElement[] = new Array(TOTAL_FRAMES + 1).fill(null);

export const preloadFrames = (
    onProgress?: (loaded: number, total: number) => void
): Promise<void> => {
    return new Promise((resolve) => {
        let loadedCount = 0;
        const priorityFrames = 10; // Load first 10 frames immediately

        const loadImage = (index: number) => {
            return new Promise<void>((imgResolve) => {
                if (imageCache[index]) {
                    loadedCount++;
                    if (onProgress) onProgress(loadedCount, TOTAL_FRAMES);
                    imgResolve();
                    return;
                }

                const img = new Image();
                img.src = getFramePath(index);
                img.onload = () => {
                    imageCache[index] = img;
                    loadedCount++;
                    if (onProgress) onProgress(loadedCount, TOTAL_FRAMES);
                    imgResolve();
                };
                img.onerror = () => {
                    console.error(`Failed to load frame ${index}`);
                    // Even on error, we count it to avoid hanging the loader
                    loadedCount++;
                    if (onProgress) onProgress(loadedCount, TOTAL_FRAMES);
                    imgResolve();
                };
            });
        };

        // Load first 10 frames with specific await to ensure immediate availability
        const loadPriority = async () => {
            const promises = [];
            for (let i = 1; i <= Math.min(priorityFrames, TOTAL_FRAMES); i++) {
                promises.push(loadImage(i));
            }
            await Promise.all(promises);

            // Allow the app to start rendering frame 1 as soon as possible
            // But continue loading the rest in background
            startBackgroundLoading();
            resolve();
        };

        const startBackgroundLoading = async () => {
            // Load the rest
            for (let i = priorityFrames + 1; i <= TOTAL_FRAMES; i++) {
                // Simple sequential loading to avoid network thrashing, or could batch
                await loadImage(i);
            }
        };

        loadPriority();
    });
};

export const getFrame = (index: number): HTMLImageElement | null => {
    if (index < 1 || index > TOTAL_FRAMES) return null;
    return imageCache[index];
};
