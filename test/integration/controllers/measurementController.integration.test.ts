import * as measurementController from "@controllers/measurementController";
import * as sensorController from "@controllers/sensorController";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { InvalidInputError } from "@models/errors/InvalidInputError";

jest.mock("@repositories/MeasurementRepository");
jest.mock("@controllers/sensorController");

describe("MeasurementController Integration Tests", () => {
  let mockMeasurementRepo: jest.Mocked<MeasurementRepository>;
  let mockSensor: SensorDAO;

  // Test data factories
  const createMockSensor = (overrides: Partial<SensorDAO> = {}): SensorDAO => ({
    id: 1,
    macAddress: "AA:BB:CC:DD:EE:FF",
    name: "Temperature Sensor",
    description: "Test sensor",
    variable: "temperature",
    unit: "°C",
    gateway: {} as GatewayDAO,
    measurements: [],
    ...overrides,
  });

  const createMockMeasurements = (values: number[]): MeasurementDAO[] =>
    values.map((value, index) => ({
      id: index + 1,
      sensor: mockSensor,
      createdAt: new Date(`2023-01-01T${10 + index}:00:00Z`),
      value,
    }));

  // Test data constants
  const TEST_VALUES = {
    NORMAL_DATASET: [10, 20, 30], // Mean: 20, Variance: 66.67
    OUTLIER_DATASET: [10, 12, 12, 13, 12, 11, 100], // 100 is clear outlier
    IDENTICAL_VALUES: [25, 25, 25], // Zero variance
    SINGLE_VALUE: [10], // Edge case
    PRECISION_TEST: [1, 2, 3], // For testing rounding: Mean: 2, Variance: 0.67
  };

  const EXPECTED_STATS = {
    NORMAL_DATASET: {
      mean: 20,
      variance: 66.67,
      upperThreshold: 36.33,
      lowerThreshold: 3.67,
    },
    EMPTY_DATASET: {
      mean: 0,
      variance: 0,
      upperThreshold: 0,
      lowerThreshold: 0,
    },
    PRECISION_TEST: {
      mean: 2,
      variance: 0.67,
      upperThreshold: 3.63,
      lowerThreshold: 0.37,
    },
  };

  const DEFAULT_PARAMS = {
    networkId: "network1",
    gatewayId: "gateway1",
    sensorMac: "AA:BB:CC:DD:EE:FF",
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockSensor = createMockSensor();

    mockMeasurementRepo = {
      createMeasurement: jest.fn(),
      getMeasurementsBySensorMac: jest.fn(),
    } as any;

    (MeasurementRepository as jest.Mock).mockImplementation(
      () => mockMeasurementRepo
    );
  });

  describe("createMeasurements", () => {
    const validMeasurements = [
      { createdAt: "2023-01-01T10:00:00Z", value: 20.5 },
      { createdAt: "2023-01-01T11:00:00Z", value: 25.0 },
    ];

    beforeEach(() => {
      (
        sensorController.findSensorInGatewayOfNetwork as jest.Mock
      ).mockResolvedValue(mockSensor);
    });

    describe("successful creation", () => {
      it("should create measurements successfully", async () => {
        await measurementController.createMeasurements(
          DEFAULT_PARAMS.networkId,
          DEFAULT_PARAMS.gatewayId,
          "sensor1",
          validMeasurements
        );

        expect(
          sensorController.findSensorInGatewayOfNetwork
        ).toHaveBeenCalledWith(
          DEFAULT_PARAMS.networkId,
          DEFAULT_PARAMS.gatewayId,
          "sensor1"
        );

        expect(mockMeasurementRepo.createMeasurement).toHaveBeenCalledTimes(2);
        expect(mockMeasurementRepo.createMeasurement).toHaveBeenCalledWith(
          mockSensor,
          new Date("2023-01-01T10:00:00Z"),
          20.5
        );
        expect(mockMeasurementRepo.createMeasurement).toHaveBeenCalledWith(
          mockSensor,
          new Date("2023-01-01T11:00:00Z"),
          25.0
        );
      });
    });

    describe("validation errors", () => {
      it.each([
        {
          name: "missing createdAt",
          measurements: [{ createdAt: "", value: 20.5 }],
        },
        {
          name: "invalid value type",
          measurements: [
            { createdAt: "2023-01-01T10:00:00Z", value: "invalid" as any },
          ],
        },
      ])(
        "should throw InvalidInputError for $name",
        async ({ measurements }) => {
          await expect(
            measurementController.createMeasurements(
              DEFAULT_PARAMS.networkId,
              DEFAULT_PARAMS.gatewayId,
              "sensor1",
              measurements
            )
          ).rejects.toThrow(InvalidInputError);
        }
      );
    });

    describe("error handling", () => {
      it("should handle repository errors", async () => {
        mockMeasurementRepo.createMeasurement.mockRejectedValue(
          new Error("Database connection failed")
        );

        await expect(
          measurementController.createMeasurements(
            DEFAULT_PARAMS.networkId,
            DEFAULT_PARAMS.gatewayId,
            "sensor1",
            validMeasurements
          )
        ).rejects.toThrow("Database connection failed");
      });

      it("should handle sensor validation failures", async () => {
        (
          sensorController.findSensorInGatewayOfNetwork as jest.Mock
        ).mockRejectedValue(new Error("Sensor not found"));

        await expect(
          measurementController.createMeasurements(
            DEFAULT_PARAMS.networkId,
            DEFAULT_PARAMS.gatewayId,
            "sensor1",
            validMeasurements
          )
        ).rejects.toThrow("Sensor not found");
      });
    });
  });

  describe("getSensorMeasurements", () => {
    beforeEach(() => {
      (
        sensorController.findSensorInGatewayOfNetwork as jest.Mock
      ).mockResolvedValue(mockSensor);
    });

    it("should return measurements with statistical calculations", async () => {
      const mockMeasurements = createMockMeasurements(
        TEST_VALUES.NORMAL_DATASET
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        mockMeasurements
      );

      const result = await measurementController.getSensorMeasurements(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(
        sensorController.findSensorInGatewayOfNetwork
      ).toHaveBeenCalledWith(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(
        mockMeasurementRepo.getMeasurementsBySensorMac
      ).toHaveBeenCalledWith(DEFAULT_PARAMS.sensorMac, undefined, undefined);

      // Verify structure
      expect(result).toHaveProperty(
        "sensorMacAddress",
        DEFAULT_PARAMS.sensorMac
      );
      expect(result).toHaveProperty("stats");
      expect(result).toHaveProperty("measurements");

      // Verify statistical calculations
      expect(result.stats).toMatchObject(EXPECTED_STATS.NORMAL_DATASET);
      expect(result.stats.startDate).toEqual(new Date("2023-01-01T10:00:00Z"));
      expect(result.stats.endDate).toEqual(new Date("2023-01-01T12:00:00Z"));

      // Verify measurements mapping
      expect(result.measurements).toHaveLength(3);
      result.measurements.forEach((measurement, index) => {
        expect(measurement).toEqual({
          createdAt: new Date(`2023-01-01T${10 + index}:00:00Z`),
          value: TEST_VALUES.NORMAL_DATASET[index],
          isOutlier: false,
        });
      });
    });

    it("should return empty measurements when no data exists", async () => {
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

      const result = await measurementController.getSensorMeasurements(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toEqual({
        sensorMacAddress: DEFAULT_PARAMS.sensorMac,
        stats: EXPECTED_STATS.EMPTY_DATASET,
      });
    });

    it("should skip sensor validation when gatewayMac is empty", async () => {
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

      await measurementController.getSensorMeasurements(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac
      );

      expect(
        sensorController.findSensorInGatewayOfNetwork
      ).not.toHaveBeenCalled();
    });

    it("should handle date range filtering", async () => {
      const startDate = new Date("2023-01-01T09:00:00Z");
      const endDate = new Date("2023-01-01T13:00:00Z");

      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

      await measurementController.getSensorMeasurements(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac,
        startDate,
        endDate
      );

      expect(
        mockMeasurementRepo.getMeasurementsBySensorMac
      ).toHaveBeenCalledWith(DEFAULT_PARAMS.sensorMac, startDate, endDate);
    });

    it("should handle repository errors gracefully", async () => {
      mockMeasurementRepo.getMeasurementsBySensorMac.mockRejectedValue(
        new Error("Database connection failed")
      );

      await expect(
        measurementController.getSensorMeasurements(
          DEFAULT_PARAMS.networkId,
          "",
          "sensor1"
        )
      ).rejects.toThrow("Database connection failed");
    });
  });

  describe("getSensorOutlierMeasurements", () => {
    beforeEach(() => {
      (
        sensorController.findSensorInGatewayOfNetwork as jest.Mock
      ).mockResolvedValue(mockSensor);
    });

    it("should identify and return outliers using statistical calculations", async () => {
      const measurementsWithOutlier = createMockMeasurements(
        TEST_VALUES.OUTLIER_DATASET
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        measurementsWithOutlier
      );

      const result = await measurementController.getSensorOutlierMeasurements(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toHaveProperty(
        "sensorMacAddress",
        DEFAULT_PARAMS.sensorMac
      );
      expect(result).toHaveProperty("stats");
      expect(result).toHaveProperty("measurements");

      // Verify outlier detection
      expect(result.measurements).toHaveLength(1);
      expect(result.measurements[0]).toEqual({
        createdAt: new Date("2023-01-01T16:00:00Z"),
        value: 100,
        isOutlier: true,
      });
    });

    it("should return empty measurements when no outliers exist", async () => {
      const mockMeasurements = createMockMeasurements(
        TEST_VALUES.NORMAL_DATASET
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        mockMeasurements
      );

      const result = await measurementController.getSensorOutlierMeasurements(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).not.toHaveProperty("measurements");
      expect(result.stats).toMatchObject(EXPECTED_STATS.NORMAL_DATASET);
    });

    it("should handle edge case with identical values", async () => {
      const identicalMeasurements = createMockMeasurements(
        TEST_VALUES.IDENTICAL_VALUES
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        identicalMeasurements
      );

      const result = await measurementController.getSensorOutlierMeasurements(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac
      );

      expect(result.stats.mean).toBe(25);
      expect(result.stats.variance).toBe(0);
      expect(result.stats.upperThreshold).toBe(25);
      expect(result.stats.lowerThreshold).toBe(25);
      expect(result).not.toHaveProperty("measurements");
    });
  });

  describe("getSensorStats", () => {
    beforeEach(() => {
      (
        sensorController.findSensorInGatewayOfNetwork as jest.Mock
      ).mockResolvedValue(mockSensor);
    });

    it("should return statistical calculations", async () => {
      const mockMeasurements = createMockMeasurements(
        TEST_VALUES.NORMAL_DATASET
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        mockMeasurements
      );

      const result = await measurementController.getSensorStats(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toEqual({
        ...EXPECTED_STATS.NORMAL_DATASET,
        startDate: new Date("2023-01-01T10:00:00Z"),
        endDate: new Date("2023-01-01T12:00:00Z"),
      });
    });

    it("should return zero stats when no measurements exist", async () => {
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

      const result = await measurementController.getSensorStats(
        DEFAULT_PARAMS.networkId,
        DEFAULT_PARAMS.gatewayId,
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toEqual(EXPECTED_STATS.EMPTY_DATASET);
    });

    it("should handle single measurement", async () => {
      const singleMeasurement = createMockMeasurements(
        TEST_VALUES.SINGLE_VALUE
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        singleMeasurement
      );

      const result = await measurementController.getSensorStats(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac
      );

      expect(result.mean).toBe(10);
      expect(result.variance).toBe(0);
      expect(result.upperThreshold).toBe(10);
      expect(result.lowerThreshold).toBe(10);
    });

    it("should handle computation with rounding precision", async () => {
      const precisionMeasurements = createMockMeasurements(
        TEST_VALUES.PRECISION_TEST
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        precisionMeasurements
      );

      const result = await measurementController.getSensorStats(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toMatchObject(EXPECTED_STATS.PRECISION_TEST);
    });
  });

  describe("Network-level operations", () => {
    const sensorMacs = ["sensor1", "sensor2"];

    beforeEach(() => {
      (
        sensorController.validateSensorMacsInNetwork as jest.Mock
      ).mockResolvedValue(sensorMacs);
    });

    describe("getNetworkSensorsStats", () => {
      it("should return stats for all valid sensors in network", async () => {
        const sensor1Measurements = createMockMeasurements([5, 10, 15]);
        const sensor2Measurements = createMockMeasurements([20, 25, 30]);

        mockMeasurementRepo.getMeasurementsBySensorMac
          .mockResolvedValueOnce(sensor1Measurements)
          .mockResolvedValueOnce(sensor2Measurements);

        const result = await measurementController.getNetworkSensorsStats(
          DEFAULT_PARAMS.networkId,
          sensorMacs
        );

        expect(
          sensorController.validateSensorMacsInNetwork
        ).toHaveBeenCalledWith(DEFAULT_PARAMS.networkId, sensorMacs);

        expect(
          mockMeasurementRepo.getMeasurementsBySensorMac
        ).toHaveBeenCalledTimes(2);
        expect(result).toHaveLength(2);

        // Verify calculations for both sensors
        expect(result[0].stats.mean).toBeCloseTo(10, 2);
        expect(result[1].stats.mean).toBeCloseTo(25, 2);
      });

      it("should handle date range for network stats", async () => {
        const startDate = new Date("2023-01-01T00:00:00Z");
        const endDate = new Date("2023-01-02T00:00:00Z");

        (
          sensorController.validateSensorMacsInNetwork as jest.Mock
        ).mockResolvedValue(["sensor1"]);
        mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

        await measurementController.getNetworkSensorsStats(
          DEFAULT_PARAMS.networkId,
          undefined,
          startDate,
          endDate
        );

        expect(
          mockMeasurementRepo.getMeasurementsBySensorMac
        ).toHaveBeenCalledWith("sensor1", startDate, endDate);
      });
    });

    describe("getNetworkSensorsMeasurements", () => {
      it("should return measurements for all valid sensors", async () => {
        mockMeasurementRepo.getMeasurementsBySensorMac
          .mockResolvedValueOnce([])
          .mockResolvedValueOnce([]);

        const result =
          await measurementController.getNetworkSensorsMeasurements(
            DEFAULT_PARAMS.networkId,
            sensorMacs
          );

        expect(
          sensorController.validateSensorMacsInNetwork
        ).toHaveBeenCalledWith(DEFAULT_PARAMS.networkId, sensorMacs);

        expect(
          mockMeasurementRepo.getMeasurementsBySensorMac
        ).toHaveBeenCalledTimes(2);
        expect(result).toHaveLength(2);

        result.forEach((sensorResult, index) => {
          expect(sensorResult).toEqual({
            sensorMacAddress: sensorMacs[index],
            stats: EXPECTED_STATS.EMPTY_DATASET,
          });
        });
      });
    });

    describe("getNetworkSensorsOutlierMeasurements", () => {
      it("should return outlier measurements for all valid sensors", async () => {
        (
          sensorController.validateSensorMacsInNetwork as jest.Mock
        ).mockResolvedValue(["sensor1"]);
        mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue([]);

        const result =
          await measurementController.getNetworkSensorsOutlierMeasurements(
            DEFAULT_PARAMS.networkId,
            ["sensor1"]
          );

        expect(
          sensorController.validateSensorMacsInNetwork
        ).toHaveBeenCalledWith(DEFAULT_PARAMS.networkId, ["sensor1"]);

        expect(result).toHaveLength(1);
        expect(result[0]).toEqual({
          sensorMacAddress: "sensor1",
          stats: EXPECTED_STATS.EMPTY_DATASET,
        });
      });
    });
  });

  describe("Integration verification", () => {
    it("should properly integrate with real computeStatistics and mappers", async () => {
      const mockMeasurements = createMockMeasurements(
        TEST_VALUES.NORMAL_DATASET
      );
      mockMeasurementRepo.getMeasurementsBySensorMac.mockResolvedValue(
        mockMeasurements
      );

      const result = await measurementController.getSensorMeasurements(
        DEFAULT_PARAMS.networkId,
        "",
        DEFAULT_PARAMS.sensorMac
      );

      expect(result).toEqual({
        sensorMacAddress: DEFAULT_PARAMS.sensorMac,
        stats: {
          ...EXPECTED_STATS.NORMAL_DATASET,
          startDate: new Date("2023-01-01T10:00:00Z"),
          endDate: new Date("2023-01-01T12:00:00Z"),
        },
        measurements: TEST_VALUES.NORMAL_DATASET.map((value, index) => ({
          createdAt: new Date(`2023-01-01T${10 + index}:00:00Z`),
          value,
          isOutlier: false,
        })),
      });
    });
  });
});
