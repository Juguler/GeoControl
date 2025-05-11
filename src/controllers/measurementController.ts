import { MeasurementRepository } from "@repositories/MeasurementRepository";
import {
  createStatsDTO,
  createMeasurementDTO,
  createMeasurementsDTO,
} from "@services/mapperService";
import { Measurements as MeasurementsDTO } from "@dto/Measurements";
import { Stats as StatsDTO } from "@dto/Stats";
import { SensorRepository } from "@repositories/SensorRepository";

export async function createMeasurements(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  measurements: { createdAt: string; value: number }[]
): Promise<void> {
  // check if the networkCode and gatewayMac are valid
  const sensorRepo = new SensorRepository
  const sensor = await sensorRepo.getSensorByMacAddress(sensorMac);
  const measurementRepo = new MeasurementRepository();
  for (const measurement of measurements) {
    if (!measurement.createdAt || typeof measurement.value !== "number") {
      throw new Error("Invalid measurement format.");
    }
    await measurementRepo.createMeasurement(
      sensor,
      new Date(measurement.createdAt),
      measurement.value
    );
  }
}

export async function getSensorMeasurements(
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO> {
  const measurementRepo = new MeasurementRepository();
  const rawMeasurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );

  // Check if there are any measurements
  if (rawMeasurements.length === 0) {
    return createMeasurementsDTO(
      sensorMac,
      createStatsDTO(0, 0, 0, 0, startDate, endDate),
      []
    );
  }

  // Sort measurements by createdAt date
  rawMeasurements.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  // Calculate mean, variance, and thresholds
  const { mean, variance, upperThreshold, lowerThreshold } = computeStats(
    rawMeasurements.map((m) => m.value),
    2
  );

  // create stats DTO
  const stats = createStatsDTO(
    mean,
    variance,
    upperThreshold,
    lowerThreshold,
    startDate ?? rawMeasurements[0].createdAt,
    endDate ?? rawMeasurements[rawMeasurements.length - 1].createdAt
  );

  // Create measurement DTO
  const measurements = rawMeasurements.map((m) =>
    createMeasurementDTO(
      m.createdAt,
      m.value,
      m.value > upperThreshold || m.value < lowerThreshold
    )
  );

  // Create measurements DTO and return
  return createMeasurementsDTO(sensorMac, stats, measurements);
}

export async function getSensorOutlierMeasurements(
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO> {
  const measurementRepo = new MeasurementRepository();
  const rawMeasurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );

  // Check if there are any measurements
  if (rawMeasurements.length === 0) {
    return createMeasurementsDTO(
      sensorMac,
      createStatsDTO(0, 0, 0, 0, startDate, endDate),
      []
    );
  }

  // Sort measurements by createdAt date
  rawMeasurements.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  // Calculate mean, variance, and thresholds
  const { mean, variance, upperThreshold, lowerThreshold } = computeStats(
    rawMeasurements.map((m) => m.value),
    2
  );

  // Filter outlier measurements and create measurement DTOs
  const outlierMeasurements = rawMeasurements
    .filter((m) => m.value > upperThreshold || m.value < lowerThreshold)
    .map((m) => createMeasurementDTO(m.createdAt, m.value, true));

  // Create stats DTO
  const stats = createStatsDTO(
    mean,
    variance,
    upperThreshold,
    lowerThreshold,
    startDate ?? rawMeasurements[0].createdAt,
    endDate ?? rawMeasurements[rawMeasurements.length - 1].createdAt
  );

  // Create measurements DTO and return
  return createMeasurementsDTO(sensorMac, stats, outlierMeasurements);
}

export async function getSensorStats(
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<StatsDTO> {
  const measurementRepo = new MeasurementRepository();
  const rawMeasurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );

  // Check if there are any measurements
  if (rawMeasurements.length === 0) {
    return createStatsDTO(0, 0, 0, 0, startDate, endDate);
  }

  // Sort measurements by createdAt date
  rawMeasurements.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  // Calculate mean, variance, and thresholds
  const { mean, variance, upperThreshold, lowerThreshold } = computeStats(
    rawMeasurements.map((m) => m.value),
    2
  );

  // Create stats DTO and return
  return createStatsDTO(
    mean,
    variance,
    upperThreshold,
    lowerThreshold,
    startDate ?? rawMeasurements[0].createdAt,
    endDate ?? rawMeasurements[rawMeasurements.length - 1].createdAt
  );
}

function roundTo(num: number, digits: number = 2): number {
  return parseFloat(num.toFixed(digits));
}

function computeStats(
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

  if (round) {
    return {
      mean: roundTo(mean, round),
      variance: roundTo(variance, round),
      upperThreshold: roundTo(upperThreshold, round),
      lowerThreshold: roundTo(lowerThreshold, round),
    };
  }

  return { mean, variance, upperThreshold, lowerThreshold };
}
