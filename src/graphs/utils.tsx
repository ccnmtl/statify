import { useEffect, useState } from 'react';
import { AUDIO_DEFAULT, Genres } from '../common';
import seedrandom from 'seedrandom';

export const cumulativeMeanFunc = (array: number[]): number[] => {
    if (array) {
        let sum = 0;
        return array.map((value, index) => {
            sum += value;
            return sum / (index + 1);
        });
    }
};

export const getDataPoints = (
    genre: string, feature: string|null , n: number, prng: seedrandom.PRNG,
    genres: Genres
): number[] => {
    const data:number[] = [];
    const chosenGenre = genres[genre];
    const chosenFeature = chosenGenre[feature ?? AUDIO_DEFAULT] as number[];
    for (let i = 0; i < n; i++) {
        data.push(chosenFeature[
            Math.floor(prng() * (chosenGenre.count-1))
        ]);
    }
    return data;
};

/**
 * Tracks the window width so graphs can redraw on resize or orientation
 * change. The listener is debounced and removed on unmount.
 */
export const useWindowWidth = (): number => {
    const [width, setWidth] = useState<number>(
        typeof window !== 'undefined' ? window.innerWidth : 0);

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;
        const handleResize = () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => setWidth(window.innerWidth), 50);
        };
        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('orientationchange', handleResize);
        };
    }, []);

    return width;
};

/**
 * True on devices whose primary pointer is a finger rather than a mouse.
 */
export const isCoarsePointer = (): boolean =>
    typeof window !== 'undefined' && !!window.matchMedia &&
    window.matchMedia('(pointer: coarse)').matches;

/**
 * Picks a text-anchor that keeps a label of roughly `halfWidth` pixels on
 * either side of `x` inside the [left, right] bounds of the graph.
 */
export const anchorWithin = (
    x: number, left: number, right: number, halfWidth: number
): 'start' | 'middle' | 'end' => {
    if (x - halfWidth < left) {
        return 'start';
    }
    if (x + halfWidth > right) {
        return 'end';
    }
    return 'middle';
};
