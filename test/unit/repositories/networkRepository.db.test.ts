import { NetworkRepository } from "@repositories/networkRepository";
import {
  initializeTestDataSource,
  closeTestDataSource,
  TestDataSource
} from "@test/setup/test-datasource";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

beforeAll(async () => {
    await initializeTestDataSource();
});

afterAll(async () => {
    await closeTestDataSource();
});

beforeEach(async () => {
    await TestDataSource.getRepository(SensorDAO).clear();
    await TestDataSource.getRepository(GatewayDAO).clear();
    await TestDataSource.getRepository(NetworkDAO).clear();
});

describe("NetworkRepository: SQLite in-memory", () => {
    const repo = new NetworkRepository();

    it("create network", async () => {
        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Test Network";
        network.description = "desc";
        network.gateways = [];
        const created = await repo.createNetwork(network);
        expect(created).toMatchObject({
        code: "NET100",
        name: "Test Network",
        description: "desc"
        });
        const found = await repo.getNetworkByCode("NET100");
        expect(found.code).toBe("NET100");
    });

    it("get network by code: not found", async () => {
        await expect(repo.getNetworkByCode("")).rejects.toThrow(NotFoundError);
    });

    it("create network: conflict", async () => {
        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Test Network";
        network.description = "desc";
        network.gateways = [];
        await repo.createNetwork(network);
        const network2 = new NetworkDAO();
        network2.code = "NET100";
        network2.name = "Another Network";
        network2.description = "desc2";
        network2.gateways = [];
        await expect(repo.createNetwork(network2)).rejects.toThrow(ConflictError);
    });

    it("update network", async () => {
        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Test Network";
        network.description = "desc";
        network.gateways = [];
        await repo.createNetwork(network);
        const updated = await repo.updateNetwork("NET100", { name: "Updated Name" });
        expect(updated.name).toBe("Updated Name");
    });

    it("update network: not found", async () => {
        await expect(repo.updateNetwork("", { name: "Updated" })).rejects.toThrow(NotFoundError);
    });

    it("update network: conflict", async () => {
        const n1 = new NetworkDAO();
        n1.code = "NET100";
        n1.name = "Test Network";
        n1.description = "desc";
        n1.gateways = [];
        await repo.createNetwork(n1);
        const n2 = new NetworkDAO();
        n2.code = "NET200";
        n2.name = "Other Network";
        n2.description = "desc2";
        n2.gateways = [];
        await repo.createNetwork(n2);
        await expect(repo.updateNetwork("NET100", { code: "NET200" })).rejects.toThrow(ConflictError);
    });

    it("delete network", async () => {
        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Test Network";
        network.description = "desc";
        network.gateways = [];
        await repo.createNetwork(network);
        await expect(repo.deleteNetwork("NET100")).resolves.toBeUndefined();
        await expect(repo.getNetworkByCode("NET100")).rejects.toThrow(NotFoundError);
    });

    it("delete network: not found", async () => {
        await expect(repo.deleteNetwork("")).rejects.toThrow(NotFoundError);
    });

    it("create network: code with special characters", async () => {
        const network = new NetworkDAO();
        network.code = "NET-100_TEST";
        network.name = "Special Network";
        network.description = "desc";
        network.gateways = [];
        
        const created = await repo.createNetwork(network);
        expect(created.code).toBe("NET-100_TEST");
        
        const found = await repo.getNetworkByCode("NET-100_TEST");
        expect(found.code).toBe("NET-100_TEST");
    });

    it("update network: same code", async () => {
        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Original Name";
        network.description = "desc";
        network.gateways = [];
        await repo.createNetwork(network);

        const updated = await repo.updateNetwork("NET100", { 
            code: "NET100",
            name: "Still Same Code" 
        });
        
        expect(updated.code).toBe("NET100");
        expect(updated.name).toBe("Still Same Code");
    });

    it("delete network: verify cascade deletion", async () => {
        const networkRepo = TestDataSource.getRepository(NetworkDAO);
        const gatewayRepo = TestDataSource.getRepository(GatewayDAO);
        const sensorRepo = TestDataSource.getRepository(SensorDAO);

        const network = new NetworkDAO();
        network.code = "NET100";
        network.name = "Test Network";
        network.description = "desc";
        network.gateways = [];
        await repo.createNetwork(network);

        const gateway = new GatewayDAO();
        gateway.macAddress = "AA:BB:CC:DD:EE:FF";
        gateway.name = "Test Gateway";
        gateway.description = "Gateway desc";
        gateway.network = network;
        gateway.sensors = [];
        await gatewayRepo.save(gateway);

        const sensor = new SensorDAO();
        sensor.macAddress = "11:22:33:44:55:66";
        sensor.name = "Test Sensor";
        sensor.description = "Sensor desc";
        sensor.variable = "temperature";
        sensor.unit = "°C";
        sensor.gateway = gateway;
        await sensorRepo.save(sensor);

        expect(await networkRepo.count()).toBe(1);
        expect(await gatewayRepo.count()).toBe(1);
        expect(await sensorRepo.count()).toBe(1);

        await repo.deleteNetwork("NET100");

        // Verify cascade deletion
        expect(await networkRepo.count()).toBe(0);
        expect(await gatewayRepo.count()).toBe(0);
        expect(await sensorRepo.count()).toBe(0);
    });
}); 