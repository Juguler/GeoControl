import * as sensorController from "@controllers/sensorController";
import { SensorDAO } from "@dao/SensorDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorRepository } from "@repositories/SensorRepository";
import { NetworkRepository } from "@repositories/networkRepository";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/SensorRepository");
jest.mock("@repositories/NetworkRepository");
jest.mock("@repositories/GatewayRepository");

describe("SensorController integration", () => {
  const fakeSensorDAO: SensorDAO = {
    id: 1,
    macAddress: "00:00:00:00:00:01",
    name: "Test Sensor",
    description: "Test Sensor Description",
    variable: "temperature",
    unit: "Celsius",
    gateway: {
      id: 1,
      macAddress: "00:00:00:00:00:02",
      name: "Test Gateway",
      description: "Test Gateway Description",
      network: {
        id: 1,
        code: "test-network",
        name: "Test Network",
        description: "Test Network Description",
        gateways: [],
      },
      sensors: [],
    },
    measurements: [],
  };

  const fakeNetworkDAO: NetworkDAO = {
    id: 1,
    code: "test-network",
    name: "Test Network",
    description: "Test Network Description",
    gateways: [
      {
        id: 1,
        macAddress: "00:00:00:00:00:02",
        name: "Test Gateway",
        description: "Test Gateway Description",
        sensors: [fakeSensorDAO],
        network: {
          id: 1,
          code: "test-network",
          name: "Test Network",
          description: "Test Network Description",
          gateways: [],
        },
      },
    ],
  };

  const fakeGatewayDAO: GatewayDAO = {
    id: 1,
    macAddress: "00:00:00:00:00:02",
    name: "Test Gateway",
    description: "Test Gateway Description",
    sensors: [fakeSensorDAO],
    network: fakeNetworkDAO,
  };

  fakeSensorDAO.gateway = fakeGatewayDAO;
  fakeNetworkDAO.gateways[0] = fakeGatewayDAO;

  it("Get all sensors: mapperService integration", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
    }));
    (SensorRepository as jest.Mock).mockImplementation(() => ({
      getAllSensorsByGateway: jest.fn().mockResolvedValue([fakeSensorDAO]),
    }));

    const expectedDTO = {
      macAddress: fakeSensorDAO.macAddress,
      name: fakeSensorDAO.name,
      description: fakeSensorDAO.description,
      variable: fakeSensorDAO.variable,
      unit: fakeSensorDAO.unit,
    };

    const result = await sensorController.getAllSensors(
      fakeNetworkDAO.code,
      fakeGatewayDAO.macAddress
    );

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      macAddress: expectedDTO.macAddress,
      name: expectedDTO.name,
      description: expectedDTO.description,
      variable: expectedDTO.variable,
      unit: expectedDTO.unit,
    });

    expect(result[0]).not.toHaveProperty("id");
    expect(result[0]).not.toHaveProperty("gateway");
    expect(result[0]).not.toHaveProperty("measurements");
  });

  it("Get all sensors: network not found", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest
        .fn()
        .mockRejectedValue(new NotFoundError("Network not found")),
    }));

    await expect(
      sensorController.getAllSensors("wrong-network", fakeGatewayDAO.macAddress)
    ).rejects.toThrow(NotFoundError);
  });

  it("Get all sensors: gateway not found in network", async () => {
    (SensorRepository as jest.Mock).mockImplementation(() => ({
      findGatewayInNetwork: jest
        .fn()
        .mockRejectedValue(
          new NotFoundError(
            `Gateway with MAC address 00:00:00:00:00:FF not found in network ${fakeNetworkDAO.code}`
          )
        ),
    }));

    await expect(
      sensorController.getAllSensors(fakeNetworkDAO.code, "00:00:00:00:00:FF")
    ).rejects.toThrow(NotFoundError);
  });

  it("get Sensor: mapperService integration", async () => {
    // Mock the NetworkRepository to return a network with the specified gateway
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
    }));

    const expectedDTO = {
      macAddress: fakeSensorDAO.macAddress,
      name: fakeSensorDAO.name,
      description: fakeSensorDAO.description,
      variable: fakeSensorDAO.variable,
      unit: fakeSensorDAO.unit,
    };

    (SensorRepository as jest.Mock).mockImplementation(() => ({
      getSensorByMacAddress: jest.fn().mockResolvedValue(fakeSensorDAO),
    }));

    const result = await sensorController.getSensor(
      "test-network",
      "00:00:00:00:00:02",
      "00:00:00:00:00:01"
    );

    expect(result).toEqual({
      macAddress: expectedDTO.macAddress,
      name: expectedDTO.name,
      description: expectedDTO.description,
      variable: expectedDTO.variable,
      unit: expectedDTO.unit,
    });
    expect(result).not.toHaveProperty("id");
    expect(result).not.toHaveProperty("gateway");
    expect(result).not.toHaveProperty("measurements");
  });

  it("Get Sensor: network not found", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest
        .fn()
        .mockRejectedValue(new NotFoundError("Network not found")),
    }));

    await expect(
      sensorController.getSensor(
        "wrong-network",
        fakeGatewayDAO.macAddress,
        fakeSensorDAO.macAddress
      )
    ).rejects.toThrow(NotFoundError);
  });

  it("Get Sensor: gateway not found", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest
        .fn()
        .mockRejectedValue(new NotFoundError("Gateway not found")),
    }));

    await expect(
      sensorController.getSensor(
        fakeNetworkDAO.code,
        "00:00:00:00:00:FF",
        fakeSensorDAO.macAddress
      )
    ).rejects.toThrow(NotFoundError);
  });

  it("Get Sensor: sensor not found", async () => {
    (SensorRepository as jest.Mock).mockImplementation(() => ({
      findGatewayInNetwork: jest
        .fn()
        .mockRejectedValue(
          new NotFoundError(
            `Gateway with MAC address 00:00:00:00:00:FF not found in network ${fakeNetworkDAO.code}`
          )
        ),
    }));

    await expect(
      sensorController.getSensor(
        fakeNetworkDAO.code,
        fakeGatewayDAO.macAddress,
        "00:00:00:00:00:FF"
      )
    ).rejects.toThrow(NotFoundError);
  });

  it("Find Sensors of Network", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
    }));

    (SensorRepository as jest.Mock).mockImplementation(() => ({
      getAllSensorsByGateway: jest.fn().mockResolvedValue([fakeSensorDAO]),
    }));

    const result = await sensorController.findSensorsOfNetwork(
      fakeNetworkDAO.code
    );

    expect(result).toHaveLength(1);
    expect(result[0].macAddress).toBe(fakeSensorDAO.macAddress);
  });

  it("Validate Sensor MACs in Network: all sensors", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
    }));

    (SensorRepository as jest.Mock).mockImplementation(() => ({
      getAllSensorsByGateway: jest.fn().mockResolvedValue([fakeSensorDAO]),
    }));

    const result = await sensorController.validateSensorMacsInNetwork(
      fakeNetworkDAO.code
    );

    expect(result).toHaveLength(1);
    expect(result[0]).toBe(fakeSensorDAO.macAddress);
  });

  it("Validate Sensor MACs in Network: InvalidInputError", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
    }));

    (SensorRepository as jest.Mock).mockImplementation(() => ({
      getAllSensorsByGateway: jest.fn().mockResolvedValue([fakeSensorDAO]),
    }));

    // MAC address non presente nella rete
    const invalidMacs = ["00:00:00:00:00:FF"];

    await expect(
      sensorController.validateSensorMacsInNetwork(
        fakeNetworkDAO.code,
        invalidMacs
      )
    ).rejects.toThrow("Invalid sensor MAC addresses: 00:00:00:00:00:FF");
  });
});
