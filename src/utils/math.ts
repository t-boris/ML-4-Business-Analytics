import { Point2D } from '../types';

/**
 * Calculate Euclidean distance between two 2D points
 */
export const euclideanDistance = (p1: Point2D, p2: Point2D): number => {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
};

/**
 * Simplified Normal CDF approximation using sigmoid
 */
export const normalCDF = (x: number, mean: number, std: number): number => {
  const t = (x - mean) / std;
  return 1 / (1 + Math.exp(-1.7 * t));
};

/**
 * Calculate mean of numeric array
 */
export const mean = (values: number[]): number => {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};

/**
 * Calculate standard deviation
 */
export const standardDeviation = (values: number[]): number => {
  if (values.length === 0) return 0;
  const avg = mean(values);
  const squareDiffs = values.map(val => Math.pow(val - avg, 2));
  return Math.sqrt(mean(squareDiffs));
};

/**
 * Standardize a value using z-score
 */
export const standardize = (value: number, meanVal: number, std: number): number => {
  return std === 0 ? 0 : (value - meanVal) / std;
};

/**
 * Sigmoid activation function
 */
export const sigmoid = (z: number): number => {
  return 1 / (1 + Math.exp(-z));
};
