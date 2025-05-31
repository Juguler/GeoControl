import { MeasurementRepository } from "@repositories/MeasurementRepository";
import {
  initializeTestDataSource,
  closeTestDataSource,
  TestDataSource,
} from "@test/setup/test-datasource";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";

let sensor: SensorDAO;
const repo = new MeasurementRepository();

beforeAll(async () => {
  await initializeTestDataSource();
});

afterAll(async () => {
  await closeTestDataSource();
});

beforeEach(async () => {
  await TestDataSource.getRepository(MeasurementDAO).clear();
  await TestDataSource.getRepository(SensorDAO).clear();
  await TestDataSource.getRepository(GatewayDAO).clear();
  await TestDataSource.getRepository(NetworkDAO).clear();
  sensor = await createAndPersistSensor();
});

// Helper to create and persist sensor and all its dependencies
async function createAndPersistSensor(): Promise<SensorDAO> {
  const networkRepo = TestDataSource.getRepository(NetworkDAO);
  const gatewayRepo = TestDataSource.getRepository(GatewayDAO);
  const sensorRepo = TestDataSource.getRepository(SensorDAO);

  const network = networkRepo.create({ code: "N1", name: "Network 1" });
  await networkRepo.save(network);

  const gateway = gatewayRepo.create({
    macAddress: "AA:BB:CC:DD:EE:FF",
    name: "Gateway 1",
    network,
  });
  await gatewayRepo.save(gateway);

  const sensor = sensorRepo.create({
    macAddress: "00:11:22:33:44:55",
    name: "Sensor 1",
    variable: "temperature",
    unit: "C",
    gateway,
  });
  return sensorRepo.save(sensor);
}

describe("MeasurementRepository: SQLite in-memory", () => {
  it("create measurement", async () => {
    const createdAt = new Date();
    const value = 42;

    const measurement = await repo.createMeasurement(sensor, createdAt, value);

    expect(measurement).toMatchObject({
      createdAt,
      value,
      sensor: expect.objectContaining({ macAddress: sensor.macAddress }),
    });

    const found = await repo.getMeasurementsBySensorMac(sensor.macAddress);
    expect(found.length).toBe(1);
    expect(found[0].value).toBe(value);
  });

  it("get measurements by sensor mac: with start and end dates", async () => {
    const t1 = new Date("2023-01-01T10:00:00Z");
    const t2 = new Date("2023-01-02T10:00:00Z");
    const t3 = new Date("2023-01-03T10:00:00Z");

    await repo.createMeasurement(sensor, t1, 10);
    await repo.createMeasurement(sensor, t2, 20);
    await repo.createMeasurement(sensor, t3, 30);

    const results = await repo.getMeasurementsBySensorMac(
      sensor.macAddress,
      new Date("2023-01-01T12:00:00Z"),
      new Date("2023-01-03T00:00:00Z")
    );

    expect(results.map((r) => r.value)).toEqual([20]);
  });

  it("get measurements by sensor mac: start date provided", async () => {
    const t1 = new Date("2023-01-01T10:00:00Z");
    const t2 = new Date("2023-01-02T10:00:00Z");

    await repo.createMeasurement(sensor, t1, 100);
    await repo.createMeasurement(sensor, t2, 200);

    const results = await repo.getMeasurementsBySensorMac(
      sensor.macAddress,
      new Date("2023-01-02T00:00:00Z")
    );

    expect(results.length).toBe(1);
    expect(results[0].value).toBe(200);
  });

  it("get measurements by sensor mac: end date provided", async () => {
    const t1 = new Date("2023-01-01T10:00:00Z");
    const t2 = new Date("2023-01-02T10:00:00Z");

    await repo.createMeasurement(sensor, t1, 100);
    await repo.createMeasurement(sensor, t2, 200);

    const results = await repo.getMeasurementsBySensorMac(
      sensor.macAddress,
        undefined,
      new Date("2023-01-01T23:59:59Z")
    );

    expect(results.length).toBe(1);
    expect(results[0].value).toBe(100);
  });

  it("get measurements by sensor mac: no date provided", async () => {
    await repo.createMeasurement(sensor, new Date("2023-01-01T10:00:00Z"), 1);
    await repo.createMeasurement(sensor, new Date("2023-01-02T10:00:00Z"), 2);

    const results = await repo.getMeasurementsBySensorMac(sensor.macAddress);
    expect(results.length).toBe(2);
  });

  it("get measurements by sensor mac: no measurements found", async () => {
    const results = await repo.getMeasurementsBySensorMac("non-existent-mac");
    expect(results).toEqual([]);
  });
});
