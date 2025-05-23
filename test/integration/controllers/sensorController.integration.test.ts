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





    /*
   it("get Sensor: throws NotFoundError if not found", async () => {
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
                    sensors: [],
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
    (SensorRepository as jest.Mock).mockImplementation(() => ({
        getSensorByMacAddress: jest.fn().mockResolvedValue(null)
    }));

    await expect(
        sensorController.getSensor("test-network", "00:00:00:00:00:02", "00:00:00:00:00:99")
    ).rejects.toThrow("Sensor with MAC address 00:00:00:00:00:99 not found in gateway 00:00:00:00:00:02 of network test-network");
    });

    it("get Sensor: throws NotFoundError if gateway not found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({
                id: 1,
                code: "test-network",
                name: "Test Network",
                description: "Test Network Description",
                gateways: [] // gateway non presente
            })
        }));
        await expect(
            sensorController.getSensor("test-network", "00:00:00:00:00:99", "00:00:00:00:00:01")
        ).rejects.toThrow("Gateway with MAC address 00:00:00:00:00:99 not found in network test-network");
    });

    it("get Sensor: throws NotFoundError if network not found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(null)
        }));
        await expect(
            sensorController.getSensor("not-exist", "00:00:00:00:00:02", "00:00:00:00:00:01")
        ).rejects.toThrow("Network with code not-exist not found");
    });

    it("getAllSensors: returns mapped sensors", async () => {
        const fakeSensorDAO: SensorDAO = {
            id: 1,
            macAddress: "00:00:00:00:00:01",
            name: "Test Sensor",
            description: "Test Sensor Description",
            variable: "temperature",
            unit: "Celsius",
            gateway: {} as any,
            measurements: []
        };
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getAllSensors: jest.fn().mockResolvedValue([fakeSensorDAO])
        }));


        const result = await sensorController.getAllSensors();
        expect(result).toEqual([{
            macAddress: fakeSensorDAO.macAddress,
            name: fakeSensorDAO.name,
            description: fakeSensorDAO.description,
            variable: fakeSensorDAO.variable,
            unit: fakeSensorDAO.unit
        }]);
    });

    it("createSensor: sensor successfully created", async () => {
        mockFind.mockResolvedValue([]);

    });

    it("createSensor: throws if sensor already exists", async () => {
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockRejectedValue(new Error("Sensor with MAC address '00:00:00:00:00:01' already exists."))
        }));
        await expect(
            sensorController.createSensor("test-network","00:00:00:00:00:02", {
                macAddress: "00:00:00:00:00:01",
                name: "Test Sensor",
                description: "Test Sensor Description",
                variable: "temperature",
                unit: "Celsius"
            })
        ).rejects.toThrow("Sensor with MAC address '00:00:00:00:00:01' already exists.");
    });

    it("deleteSensor: calls repository and returns void", async () => {
        const deleteMock = jest.fn().mockResolvedValue(undefined);
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            deleteSensor: deleteMock
        }));
        await expect(sensorController.deleteSensor("00:00:00:00:00:01")).resolves.toBeUndefined();
        expect(deleteMock).toHaveBeenCalledWith("00:00:00:00:00:01");
    });

    it("updateSensor: updates and returns mapped sensor", async () => {
        const fakeSensorDAO: SensorDAO = {
            id: 1,
            macAddress: "00:00:00:00:00:01",
            name: "Updated Sensor",
            description: "Updated Description",
            variable: "humidity",
            unit: "Percent",
            gateway: {} as any,
            measurements: []
        };
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockResolvedValue(fakeSensorDAO)
        }));

        const result = await sensorController.updateSensor("00:00:00:00:00:01", {
            name: "Updated Sensor",
            description: "Updated Description",
            variable: "humidity",
            unit: "Percent"
        });
        expect(result).toEqual({
            macAddress: fakeSensorDAO.macAddress,
            name: fakeSensorDAO.name,
            description: fakeSensorDAO.description,
            variable: fakeSensorDAO.variable,
            unit: fakeSensorDAO.unit
        });
    });

    it("updateSensor: throws if update fails", async () => {
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockRejectedValue(new Error("Update failed"))
        }));
        await expect(
            sensorController.updateSensor("00:00:00:00:00:01", { name: "fail" })
        ).rejects.toThrow("Update failed");
    });*/
});
