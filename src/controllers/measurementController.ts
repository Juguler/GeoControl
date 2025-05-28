import { MeasurementRepository } from "@repositories/MeasurementRepository";
import {
  createStatsDTO,
  createMeasurementDTO,
  createMeasurementsDTO,
} from "@services/mapperService";
import { Measurements as MeasurementsDTO } from "@dto/Measurements";
import { Stats as StatsDTO } from "@dto/Stats";
import {
  findSensorInGatewayOfNetwork,
  validateSensorMacsInNetwork,
} from "@controllers/sensorController";
import { computeStatistics } from "@services/measurementService";
import { InvalidInputError } from "@models/errors/InvalidInputError";

export async function createMeasurements(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  measurements: { createdAt: string; value: number }[]
): Promise<void> {
  const sensor = await findSensorInGatewayOfNetwork(
    networkCode,
    gatewayMac,
    sensorMac
  );
  const measurementRepo = new MeasurementRepository();
  for (const measurement of measurements) {
    if (!measurement.createdAt || typeof measurement.value !== "number") {
      throw new InvalidInputError("Invalid measurement format.");
    }
    const measurementDate = new Date(measurement.createdAt);
    if (measurementDate > new Date()) {
      throw new InvalidInputError("Measurement date cannot be in the future.");
    }
    await measurementRepo.createMeasurement(
      sensor,
      measurementDate,
      measurement.value
    );
  }
}

export async function getSensorMeasurements(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO> {
  // Check if the networkCode is valid and the gateway belongs to the network and the sensor belongs to the gateway
  if (gatewayMac !== "") {
    await findSensorInGatewayOfNetwork(networkCode, gatewayMac, sensorMac);
  }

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
  const { mean, variance, upperThreshold, lowerThreshold } = computeStatistics(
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
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO> {
  // Check if the networkCode is valid and the gateway belongs to the network and the sensor belongs to the gateway
  if (gatewayMac !== "") {
    await findSensorInGatewayOfNetwork(networkCode, gatewayMac, sensorMac);
  }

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
  const { mean, variance, upperThreshold, lowerThreshold } = computeStatistics(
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
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: Date,
  endDate?: Date
): Promise<StatsDTO> {
  // Check if the networkCode is valid and the gateway belongs to the network and the sensor belongs to the gateway
  if (gatewayMac !== "") {
    await findSensorInGatewayOfNetwork(networkCode, gatewayMac, sensorMac);
  }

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
  const { mean, variance, upperThreshold, lowerThreshold } = computeStatistics(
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

export async function getNetworkSensorsStats(
  networkCode: string,
  sensorMacs?: string[],
  startDate?: Date,
  endDate?: Date
): Promise<{ sensorMacAddress: string; stats: StatsDTO }[]> {
  const validSensorMacs = await validateSensorMacsInNetwork(
    networkCode,
    sensorMacs
  );

  return Promise.all(
    validSensorMacs.map(async (sensorMac) => {
      const stats = await getSensorStats(
        networkCode,
        "",
        sensorMac,
        startDate,
        endDate
      );
      return {
        sensorMacAddress: sensorMac,
        stats,
      };
    })
  );
}

export async function getNetworkSensorsMeasurements(
  networkCode: string,
  sensorMacs?: string[],
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO[]> {
  const validSensorMacs = await validateSensorMacsInNetwork(
    networkCode,
    sensorMacs
  );

  return Promise.all(
    validSensorMacs.map((sensorMac) =>
      getSensorMeasurements(networkCode, "", sensorMac, startDate, endDate)
    )
  );
}

export async function getNetworkSensorsOutlierMeasurements(
  networkCode: string,
  sensorMacs?: string[],
  startDate?: Date,
  endDate?: Date
): Promise<MeasurementsDTO[]> {
  const validSensorMacs = await validateSensorMacsInNetwork(
    networkCode,
    sensorMacs
  );

  return Promise.all(
    validSensorMacs.map((sensorMac) =>
      getSensorOutlierMeasurements(
        networkCode,
        "",
        sensorMac,
        startDate,
        endDate
      )
    )
  );
}
