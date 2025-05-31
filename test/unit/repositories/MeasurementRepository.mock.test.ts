import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { Between, MoreThanOrEqual, LessThanOrEqual } from "typeorm";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      save: mockSave,
      remove: mockRemove,
    }),
  },
}));

describe("MeasurementRepository: mocked database", () => {
  const repo = new MeasurementRepository();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("create measurement", async () => {
    const sensor = { macAddress: "00:11:22:33:44:55" } as SensorDAO;
    const createdAt = new Date();
    const value = 42;

    const savedMeasurement = new MeasurementDAO();
    savedMeasurement.sensor = sensor;
    savedMeasurement.createdAt = createdAt;
    savedMeasurement.value = value;

    mockSave.mockResolvedValue(savedMeasurement);

    const result = await repo.createMeasurement(sensor, createdAt, value);

    expect(result).toBeInstanceOf(MeasurementDAO);
    expect(result.sensor).toBe(sensor);
    expect(result.createdAt).toBe(createdAt);
    expect(result.value).toBe(value);
    expect(mockSave).toHaveBeenCalledWith({
      sensor,
      createdAt,
      value,
    });
  });

  it("get measurements by sensor mac: no dates provided", async () => {
    const sensorMac = "00:11:22:33:44:55";
    const measurements = [new MeasurementDAO(), new MeasurementDAO()];

    mockFind.mockResolvedValue(measurements);

    const result = await repo.getMeasurementsBySensorMac(sensorMac);

    expect(result).toEqual(measurements);
    expect(mockFind).toHaveBeenCalledWith({
      where: {
        sensor: {
          macAddress: sensorMac,
        },
      },
      relations: ["sensor"],
    });
  });

  it("get measurements by sensor mac: start date provided", async () => {
    const sensorMac = "00:11:22:33:44:55";
    const startDate = new Date("2023-01-01");
    const measurements = [new MeasurementDAO(), new MeasurementDAO()];

    mockFind.mockResolvedValue(measurements);

    const result = await repo.getMeasurementsBySensorMac(sensorMac, startDate);

    expect(result).toEqual(measurements);
    expect(mockFind).toHaveBeenCalledWith({
      where: {
        sensor: {
          macAddress: sensorMac,
        },
        createdAt: MoreThanOrEqual(startDate),
      },
      relations: ["sensor"],
    });
  });

  it("get measurements by sensor mac: end date provided", async () => {
    const sensorMac = "00:11:22:33:44:55";
    const endDate = new Date("2023-01-01");
    const measurements = [new MeasurementDAO(), new MeasurementDAO()];

    mockFind.mockResolvedValue(measurements);

    const result = await repo.getMeasurementsBySensorMac(
      sensorMac,
      undefined,
      endDate
    );

    expect(result).toEqual(measurements);
    expect(mockFind).toHaveBeenCalledWith({
      where: {
        sensor: {
          macAddress: sensorMac,
        },
        createdAt: LessThanOrEqual(endDate),
      },
      relations: ["sensor"],
    });
  });

  it("get measurements by sensor mac: start and end dates provided", async () => {
    const sensorMac = "00:11:22:33:44:55";
    const startDate = new Date("2023-01-01");
    const endDate = new Date("2023-01-02");
    const measurements = [new MeasurementDAO(), new MeasurementDAO()];

    mockFind.mockResolvedValue(measurements);

    const result = await repo.getMeasurementsBySensorMac(
      sensorMac,
      startDate,
      endDate
    );

    expect(result).toEqual(measurements);
    expect(mockFind).toHaveBeenCalledWith({
      where: {
        sensor: {
          macAddress: sensorMac,
        },
        createdAt: Between(startDate, endDate),
      },
      relations: ["sensor"],
    });
  });

  it("get measurements by sensor mac: no measurements found", async () => {
    const sensorMac = "00:11:22:33:44:55";

    mockFind.mockResolvedValue([]);

    const result = await repo.getMeasurementsBySensorMac(sensorMac);

    expect(result).toEqual([]);
    expect(mockFind).toHaveBeenCalledWith({
      where: {
        sensor: {
          macAddress: sensorMac,
        },
      },
      relations: ["sensor"],
    });
  });
});
