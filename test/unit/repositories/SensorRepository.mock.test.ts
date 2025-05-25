import { SensorRepository } from "@repositories/SensorRepository";
import { SensorDAO } from "@dao/SensorDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { UserType } from "@models/UserType";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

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

describe("SensorRepository: mocked database", () => {
  const repo = new SensorRepository();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const fakeSensorDAO = new SensorDAO();
  fakeSensorDAO.id = 1;
  fakeSensorDAO.macAddress = "00:00:00:00:00:01";
  fakeSensorDAO.name = "Test Sensor";
  fakeSensorDAO.description = "Test Sensor Description";
  fakeSensorDAO.variable = "temperature";
  fakeSensorDAO.unit = "Celsius";

  const fakeNetworkDAO = new NetworkDAO();
  fakeNetworkDAO.id = 1;
  fakeNetworkDAO.code = "test-network";
  fakeNetworkDAO.name = "Test Network";
  fakeNetworkDAO.description = "Test Network Description";
  fakeNetworkDAO.gateways = [];

  const fakeGatewayDAO = new GatewayDAO();
  fakeGatewayDAO.id = 1;
  fakeGatewayDAO.macAddress = "00:00:00:00:00:02";
  fakeGatewayDAO.name = "Test Gateway";
  fakeGatewayDAO.sensors = [fakeSensorDAO];
  fakeGatewayDAO.network = fakeNetworkDAO;

  fakeSensorDAO.gateway = fakeGatewayDAO;
  fakeNetworkDAO.gateways.push(fakeGatewayDAO);

  it("Create sensor", async () => {
    mockFind.mockResolvedValue([]);
    mockSave.mockResolvedValue(fakeSensorDAO);

    const result = await repo.createSensor(fakeGatewayDAO, fakeSensorDAO);

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("00:00:00:00:00:01");
    expect(result.name).toBe("Test Sensor");
    expect(result.variable).toBe("temperature");
    expect(result.unit).toBe("Celsius");
    expect(mockSave).toHaveBeenCalledWith(fakeSensorDAO);
  });

  it("Create sensor: conflict", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);

    await expect(
      repo.createSensor(fakeGatewayDAO, fakeSensorDAO)
    ).rejects.toThrow(ConflictError);
  });

  it("Get all sensors", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);

    const result = await repo.getAllSensors();

    expect(result).toHaveLength(1);
    expect(result[0]).toBeInstanceOf(SensorDAO);
    expect(result[0].macAddress).toBe("00:00:00:00:00:01");
    expect(result[0].name).toBe("Test Sensor");
    expect(result[0].variable).toBe("temperature");
    expect(result[0].unit).toBe("Celsius");
  });

  it("Get all sensors of a gateway", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);

    const result = await repo.getAllSensorsByGateway(fakeGatewayDAO);

    expect(result).toHaveLength(1);
    expect(result[0]).toBeInstanceOf(SensorDAO);
    expect(result[0].macAddress).toBe("00:00:00:00:00:01");
    expect(result[0].name).toBe("Test Sensor");
    expect(result[0].variable).toBe("temperature");
    expect(result[0].unit).toBe("Celsius");
  });

  it("Get sensor by MAC address", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);

    const result = await repo.getSensorByMacAddress("00:00:00:00:00:01");

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("00:00:00:00:00:01");
    expect(result.name).toBe("Test Sensor");
    expect(result.variable).toBe("temperature");
    expect(result.unit).toBe("Celsius");
  });

  it("Get sensor by MAC address: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(
      repo.getSensorByMacAddress("00:00:00:00:00:99")
    ).rejects.toThrow(NotFoundError);
  });

  it("Delete sensor", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);
    mockRemove.mockResolvedValue(undefined);

    await repo.deleteSensor("00:00:00:00:00:01");
    expect(mockRemove).toHaveBeenCalledWith(fakeSensorDAO);
  });

  it("Update sensor", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);
    mockSave.mockResolvedValue(fakeSensorDAO);

    const updatedSensor: Partial<SensorDAO> = {
      macAddress: "00:00:00:00:00:01",
      name: "Updated Sensor",
      description: "Test Sensor Description",
      variable: "humidity",
      unit: "Percentage",
    };

    const result = await repo.updateSensor(
      fakeSensorDAO.macAddress,
      updatedSensor
    );

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("00:00:00:00:00:01");
    expect(result.name).toBe("Updated Sensor");
    expect(result.variable).toBe("humidity");
    expect(result.unit).toBe("Percentage");
  });

  it("Update sensor: conflict on MAC address", async () => {
    mockFind.mockResolvedValue([fakeSensorDAO]);
    const updatedSensor: Partial<SensorDAO> = {
      macAddress: "00:00:00:00:00:02", // Different MAC address
      name: "Updated Sensor",
      description: "Test Sensor Description",
      variable: "humidity",
      unit: "Percentage",
    };

    await expect(
      repo.updateSensor(fakeSensorDAO.macAddress, updatedSensor)
    ).rejects.toThrow(ConflictError);
  });

  
});
