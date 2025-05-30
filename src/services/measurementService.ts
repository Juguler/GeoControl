function roundTo(num: number, digits: number): number {
  return parseFloat(num.toFixed(digits));
}

export function computeStatistics(
  values: number[],
  round?: number
): {
  mean: number;
  variance: number;
  upperThreshold: number;
  lowerThreshold: number;
} {
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  const variance =
    values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);
  const upperThreshold = mean + 2 * stdDev;
  const lowerThreshold = mean - 2 * stdDev;

  if (typeof round === "number") {
    return {
      mean: roundTo(mean, round),
      variance: roundTo(variance, round),
      upperThreshold: roundTo(upperThreshold, round),
      lowerThreshold: roundTo(lowerThreshold, round),
    };
  }

  return { mean, variance, upperThreshold, lowerThreshold };
}
