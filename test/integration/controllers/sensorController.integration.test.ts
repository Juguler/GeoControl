import * as sensorController from "@controllers/sensorController";
import { SensorDAO } from "@dao/SensorDAO";
import { SensorRepository } from "@repositories/SensorRepository";
import { NetworkRepository } from "@repositories/networkRepository";

jest.mock("@repositories/SensorRepository");
jest.mock("@repositories/NetworkRepository");
jest.mock("@repositories/GatewayRepository");

describe("SensorController integration", () => {
    
    it("get Sensor: mapperService integration", async () => {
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
            measurements: []
        };
        // Mock the NetworkRepository to return a network with the specified gateway
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({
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
                    }
                }
            ]
            })
        }));

        const expectedDTO = {
            macAddress: fakeSensorDAO.macAddress,
            name: fakeSensorDAO.name,
            description: fakeSensorDAO.description,
            variable: fakeSensorDAO.variable,
            unit: fakeSensorDAO.unit,
        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMacAddress: jest.fn().mockResolvedValue(fakeSensorDAO)
        }));

        const result = await sensorController.getSensor("test-network", "00:00:00:00:00:02", "00:00:00:00:00:01");

        expect(result).toEqual({
            macAddress: expectedDTO.macAddress,
            name: expectedDTO.name,
            description: expectedDTO.description,
            variable: expectedDTO.variable,
            unit: expectedDTO.unit
        });
        expect(result).not.toHaveProperty("id");
        expect(result).not.toHaveProperty("gateway");
        expect(result).not.toHaveProperty("measurements");
    });
});
