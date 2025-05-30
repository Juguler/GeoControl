import { SensorRepository } from "@repositories/SensorRepository";
import {
  initializeTestDataSource,
  closeTestDataSource,
  TestDataSource,
} from "@test/setup/test-datasource";
import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

let gateway: GatewayDAO;
let network: NetworkDAO;

beforeAll(async () => {
  await initializeTestDataSource();
  network = new NetworkDAO();
  network.code = "test-network";
  network.name = "Test Network";
  network.description = "Test Network Description";
  await TestDataSource.getRepository(NetworkDAO).save(network);

  gateway = new GatewayDAO();
  gateway.macAddress = "00:00:00:00:00:01";
  gateway.name = "Test Gateway";
  gateway.description = "Test Gateway Description";
  gateway.network = network;
  await TestDataSource.getRepository(GatewayDAO).save(gateway);
});

afterAll(async () => {
  await closeTestDataSource();
});

beforeEach(async () => {
  await TestDataSource.getRepository(SensorDAO).clear();
});

describe("SensorRepository: SQLite in-memory", () => {
  const repo = new SensorRepository();

  const sensor1 = new SensorDAO();
  sensor1.macAddress = "00:00:00:00:00:02";
  sensor1.name = "Sensor 1";
  sensor1.description = "Description 1";
  sensor1.variable = "temperature";
  sensor1.unit = "Celsius";

  const sensor2 = new SensorDAO();
  sensor2.macAddress = "00:00:00:00:00:03";
  sensor2.name = "Sensor 2";
  sensor2.description = "Description 2";
  sensor2.variable = "humidity";
  sensor2.unit = "Percent";

  it("Get all sensors", async () => {
    await repo.createSensor(gateway, sensor1);
    await repo.createSensor(gateway, sensor2);

    const sensors = await repo.getAllSensors();

    expect(sensors).toHaveLength(2);
    expect(sensors[0].macAddress).toBe("00:00:00:00:00:02");
    expect(sensors[1].macAddress).toBe("00:00:00:00:00:03");
  });

  it("Get all sensors of a gateway", async () => {
    await repo.createSensor(gateway, sensor1);
    await repo.createSensor(gateway, sensor2);

    const sensors = await repo.getAllSensorsByGateway(gateway);

    expect(sensors).toHaveLength(2);
    expect(sensors[0].macAddress).toBe("00:00:00:00:00:02");
    expect(sensors[1].macAddress).toBe("00:00:00:00:00:03");
  });

  it("Get sensor by MAC address", async () => {
    await repo.createSensor(gateway, sensor1);
    await repo.createSensor(gateway, sensor2);

    const foundSensor = await repo.getSensorByMacAddress(sensor1.macAddress);

    expect(foundSensor).toBeInstanceOf(SensorDAO);
    expect(foundSensor.macAddress).toBe("00:00:00:00:00:02");
  });

  it("Get sensor by MAC address: not found", async () => {
    await repo.createSensor(gateway, sensor1);
    await expect(
      repo.getSensorByMacAddress("00:00:00:00:00:99")
    ).rejects.toThrow(NotFoundError);
  });

  it("Create sensor", async () => {
    const createdSensor = await repo.createSensor(gateway, sensor1);

    expect(createdSensor).toBeInstanceOf(SensorDAO);
    expect(createdSensor.macAddress).toBe("00:00:00:00:00:02");
    expect(createdSensor.name).toBe("Sensor 1");
    expect(createdSensor.variable).toBe("temperature");
    expect(createdSensor.unit).toBe("Celsius");
  });

  it("Create sensor: conflict", async () => {
    await repo.createSensor(gateway, sensor1);

    await expect(repo.createSensor(gateway, sensor1)).rejects.toThrow(
      ConflictError
    );
  });

  it("Delete sensor", async () => {
    const createdSensor = await repo.createSensor(gateway, sensor1);
    await repo.deleteSensor(createdSensor.macAddress);

    await expect(
      repo.getSensorByMacAddress(createdSensor.macAddress)
    ).rejects.toThrow(NotFoundError);
  });

  it("Update sensor", async () => {
    const createdSensor = await repo.createSensor(gateway, sensor1);
    const updatedData: Partial<SensorDAO> = {
      name: "Updated Sensor 1",
      variable: "pressure",
      unit: "Pascal",
    };

    const updatedSensor = await repo.updateSensor(
      createdSensor.macAddress,
      updatedData
    );

    expect(updatedSensor).toBeInstanceOf(SensorDAO);
    expect(updatedSensor.name).toBe("Updated Sensor 1");
    expect(updatedSensor.variable).toBe("pressure");
    expect(updatedSensor.unit).toBe("Pascal");
  });

  it("Update sensor: conflict on MAC address", async () => {
    await repo.createSensor(gateway, sensor1);
    await repo.createSensor(gateway, sensor2);

    const sensorToUpdate: Partial<SensorDAO> = {
      macAddress: "00:00:00:00:00:03", // Different MAC address
      name: "Updated Sensor 1",
      variable: "pressure",
      unit: "Pascal",
    };

    await expect(
      repo.updateSensor(sensor1.macAddress, sensorToUpdate)
    ).rejects.toThrow(ConflictError);
  });
});
