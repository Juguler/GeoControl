import { computeStatistics } from '@services/measurementService';

describe('computeStatistics', () => {
  describe('basic functionality', () => {
    it('should compute correct statistics for a simple dataset', () => {
      const values = [1, 2, 3, 4, 5];
      const result = computeStatistics(values);

      expect(result.mean).toBe(3);
      expect(result.variance).toBe(2);
      expect(result.upperThreshold).toBe(3 + 2 * Math.sqrt(2));
      expect(result.lowerThreshold).toBe(3 - 2 * Math.sqrt(2));
    });

    it('should handle a single value', () => {
      const values = [10];
      const result = computeStatistics(values);

      expect(result.mean).toBe(10);
      expect(result.variance).toBe(0);
      expect(result.upperThreshold).toBe(10);
      expect(result.lowerThreshold).toBe(10);
    });

    it('should handle identical values', () => {
      const values = [5, 5, 5, 5];
      const result = computeStatistics(values);

      expect(result.mean).toBe(5);
      expect(result.variance).toBe(0);
      expect(result.upperThreshold).toBe(5);
      expect(result.lowerThreshold).toBe(5);
    });

    it('should handle negative values', () => {
      const values = [-2, -1, 0, 1, 2];
      const result = computeStatistics(values);

      expect(result.mean).toBe(0);
      expect(result.variance).toBe(2);
      expect(result.upperThreshold).toBe(2 * Math.sqrt(2));
      expect(result.lowerThreshold).toBe(-2 * Math.sqrt(2));
    });

    it('should handle decimal values', () => {
      const values = [1.5, 2.5, 3.5];
      const result = computeStatistics(values);

      expect(result.mean).toBeCloseTo(2.5);
      expect(result.variance).toBeCloseTo(2/3);
      const expectedStdDev = Math.sqrt(2/3);
      expect(result.upperThreshold).toBeCloseTo(2.5 + 2 * expectedStdDev);
      expect(result.lowerThreshold).toBeCloseTo(2.5 - 2 * expectedStdDev);
    });
  });

  describe('rounding functionality', () => {
    it('should round to 2 decimal places by default when round parameter is provided', () => {
      const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const result = computeStatistics(values, 2);

      expect(result.mean).toBe(5.5);
      expect(result.variance).toBe(8.25);
      expect(result.upperThreshold).toBeCloseTo(11.24, 2);
      expect(result.lowerThreshold).toBeCloseTo(-0.24, 2);
    });

    it('should round to specified number of decimal places', () => {
      const values = [1.111, 2.222, 3.333];
      const result = computeStatistics(values, 1);

      expect(typeof result.mean).toBe('number');
      expect(typeof result.variance).toBe('number');
      expect(typeof result.upperThreshold).toBe('number');
      expect(typeof result.lowerThreshold).toBe('number');
      
      // Check that values are properly rounded to 1 decimal place
      expect(Number(result.mean.toFixed(1))).toBe(result.mean);
      expect(Number(result.variance.toFixed(1))).toBe(result.variance);
      expect(Number(result.upperThreshold.toFixed(1))).toBe(result.upperThreshold);
      expect(Number(result.lowerThreshold.toFixed(1))).toBe(result.lowerThreshold);
    });

    it('should round to 0 decimal places (integers)', () => {
      const values = [1.7, 2.3, 3.9];
      const result = computeStatistics(values, 0);

      expect(result.mean % 1).toBe(0);
      expect(result.variance % 1).toBe(0);
      expect(result.upperThreshold % 1).toBe(0);
      expect(result.lowerThreshold % 1).toBe(0);
    });

    it('should not round when round parameter is not provided', () => {
      const values = [1, 2, 3, 4, 5, 6, 7];
      const result = computeStatistics(values);

      // These should be exact values without rounding
      expect(result.mean).toBe(4);
      expect(result.variance).toBe(4);
      const stdDev = 2;
      expect(result.upperThreshold).toBe(8);
      expect(result.lowerThreshold).toBe(0);
    });

    it('should not round when round parameter is undefined', () => {
      const values = [1.123456789, 2.987654321];
      const result = computeStatistics(values, undefined);

      // Should maintain full precision
      expect(result.mean.toString().length).toBeGreaterThan(5);
    });
  });

  describe('edge cases', () => {
    it('should handle very large numbers', () => {
      const values = [1000000, 2000000, 3000000];
      const result = computeStatistics(values);

      expect(result.mean).toBe(2000000);
      expect(result.variance).toBeCloseTo(666666666666.67, 2);
    });

    it('should handle very small numbers', () => {
      const values = [0.001, 0.002, 0.003];
      const result = computeStatistics(values);

      expect(result.mean).toBeCloseTo(0.002);
      expect(result.variance).toBeCloseTo(0.000000666667, 10);
    });

    it('should handle mixed positive and negative values', () => {
      const values = [-10, -5, 0, 5, 10];
      const result = computeStatistics(values);

      expect(result.mean).toBe(0);
      expect(result.variance).toBe(50);
      const expectedStdDev = Math.sqrt(50);
      expect(result.upperThreshold).toBeCloseTo(2 * expectedStdDev);
      expect(result.lowerThreshold).toBeCloseTo(-2 * expectedStdDev);
    });
  });

  describe('return value structure', () => {
    it('should return an object with correct properties', () => {
      const values = [1, 2, 3];
      const result = computeStatistics(values);

      expect(result).toHaveProperty('mean');
      expect(result).toHaveProperty('variance');
      expect(result).toHaveProperty('upperThreshold');
      expect(result).toHaveProperty('lowerThreshold');
      expect(Object.keys(result)).toHaveLength(4);
    });

    it('should return numbers for all properties', () => {
      const values = [1, 2, 3];
      const result = computeStatistics(values);

      expect(typeof result.mean).toBe('number');
      expect(typeof result.variance).toBe('number');
      expect(typeof result.upperThreshold).toBe('number');
      expect(typeof result.lowerThreshold).toBe('number');
    });
  });

  describe('mathematical correctness', () => {
    it('should calculate mean correctly', () => {
      const values = [10, 20, 30, 40];
      const result = computeStatistics(values);
      const expectedMean = (10 + 20 + 30 + 40) / 4;

      expect(result.mean).toBe(expectedMean);
    });

    it('should calculate variance correctly (population variance)', () => {
      const values = [2, 4, 6];
      const result = computeStatistics(values);
      const mean = 4;
      const expectedVariance = ((2-4)**2 + (4-4)**2 + (6-4)**2) / 3;

      expect(result.variance).toBeCloseTo(expectedVariance);
    });

    it('should calculate thresholds using 2 standard deviations', () => {
      const values = [0, 10, 20];
      const result = computeStatistics(values);
      const mean = 10;
      const variance = 200/3;
      const stdDev = Math.sqrt(variance);

      expect(result.upperThreshold).toBeCloseTo(mean + 2 * stdDev);
      expect(result.lowerThreshold).toBeCloseTo(mean - 2 * stdDev);
    });
  });
});