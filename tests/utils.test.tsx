import { 
    GAUSSIAN, gaussian, stdError, twoSidedPValue
} from '../src/graphs/estimatedSampleDistribution';
//TODO: mock out genres

import { getDataPoints } from '../src/graphs/utils'
import seedrandom from 'seedrandom'; 

const N = 100;

describe('Gaussian Function', () => {
    const x = 25.3, se = 2.76, mean = 24.5;
    const z = (x - mean) / se;
    test('Runs properly', () => {
        expect(gaussian(0, 1, 0, N)).toBe(GAUSSIAN / 1 * N);
        expect(gaussian(x, se, mean, N)).toBe(
            GAUSSIAN * Math.exp(-0.5 * z * z) / se * N);
    });
    test('(se) and (n) cannot be zero', () => {
        // Throws error if se or n is 0
        expect(() => {gaussian(0, 0, 0, N)}).toThrow('Divide by zero');
        expect(() => {gaussian(0, 1, 0, 0)}).toThrow('Divide by zero');
    });
});

describe('Standard Error Function', () => {
    const data = [1, 4, 5, 2, 6, 8, 3, 6, 3, 2, 6, 5, 9, 2, 5, 8, 1, 3, 6, 5];
    test('Runs Properly', () => {
        expect(stdError(data, data.length)).toBe(0.5256574830378469);
    });
    test('Sanitizes inputs', () => {
        expect(stdError([], 0)).toBe(0);
    });
});

// describe('Get Datapoints Function', () => {
    // test('The right number of datapoints are collected', () => {
    //     const prng = seedrandom('12345678');
    //     const points1 = getDataPoints('alternative_rock', 'tempo', 25, prng);
    //     expect(points1.length).toEqual(25);
    // });
    
    // test('A given seed generates the same datapoints', () => {
    //     let prng1 = seedrandom('12345678');
    //     const points1 = getDataPoints('alternative_rock', 'tempo', 25, prng1);
    //     prng1 = seedrandom('12345678');
    //     const points2 = getDataPoints('alternative_rock', 'tempo', 25, prng1);
    //     expect(points1).toEqual(points2);
    // });
// });
describe('Two-sided p-value', () => {
    test('matches known normal-distribution values', () => {
        expect(twoSidedPValue(0)).toBeCloseTo(1, 5);
        expect(twoSidedPValue(1)).toBeCloseTo(0.3173, 3);
        expect(twoSidedPValue(1.96)).toBeCloseTo(0.05, 3);
        expect(twoSidedPValue(3)).toBeCloseTo(0.0027, 3);
    });
    test('is symmetric in t', () => {
        expect(twoSidedPValue(-2.5)).toBeCloseTo(twoSidedPValue(2.5), 10);
    });
    test('handles infinite t (identical-variance edge cases)', () => {
        expect(twoSidedPValue(Infinity)).toBe(0);
    });
});
