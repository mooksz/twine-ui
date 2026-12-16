import type { ImageProps } from 'next/image';

export function getImageData(image: ImageProps) {
    const { width, height } = image;
    const src = typeof image.src === 'object' && 'default' in image.src ? image.src.default : image.src;

    if (typeof src === 'string') return { src, width: Number(width), height: Number(height) };

    return { src: src.src, width: Number(width ?? src.width), height: Number(height ?? src.height) };
}
