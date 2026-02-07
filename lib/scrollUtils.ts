export const mapScrollToFrame = (
    scrollProgress: number, // 0 to 1
    totalFrames: number
): number => {
    const frameIndex = Math.floor(scrollProgress * totalFrames) + 1;
    return Math.min(Math.max(frameIndex, 1), totalFrames);
};
