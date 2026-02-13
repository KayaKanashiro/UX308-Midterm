import { cubeVolume } from './cube.js';

describe('cubeVolume', () => {

    it('should return 1 when height is 1 meter', () => {
        expect(cubeVolume(1)).toBe(1);
    });

    it('should return 8 when height is 2 meters', () => {
        expect(cubeVolume(2)).toBe(8);
    });

    it('should return 42.875 when height is 3.5 meters', () => {
        expect(cubeVolume(3.5)).toBe(42.875);
    });

});