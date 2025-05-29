import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { NetworkRepository } from "@repositories/networkRepository";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { TestDataSource } from "@test/setup/test-datasource";

describe("Network API (e2e)", () => {
  let adminToken: string;
  let operatorToken: string;
  let viewerToken: string;
  let repo: NetworkRepository;

  beforeAll(async () => {
    await beforeAllE2e();
    adminToken = generateToken(TEST_USERS.admin);
    operatorToken = generateToken(TEST_USERS.operator);
    viewerToken = generateToken(TEST_USERS.viewer);
    repo = new NetworkRepository();
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  beforeEach(async () => {
    await TestDataSource.getRepository(SensorDAO).clear();
    await TestDataSource.getRepository(GatewayDAO).clear();
    await TestDataSource.getRepository(NetworkDAO).clear();
  });

  describe("GET /networks (e2e)", () => {
    it("get all networks: returns empty array when no networks exist", async () => { //for 0 iteration, continues with 1 and multiple(?)
      const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    it("get all networks: returns single network when one network exists", async () => {
      // Create a test network
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].code).toBe("NET001");
      expect(res.body[0].name).toBe("Test Network");
    });

    it("get all networks: returns multiple networks when multiple network exist", async () => {
      for (let i = 1; i <= 3; i++) {
        const network = new NetworkDAO();
        network.code = `NET00${i}`;
        network.name = `Test Network ${i}`;
        network.description = `A test network ${i}`;
        network.gateways = [];
        await repo.createNetwork(network);
      }

      const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(3);
      
      // Verify all networks are returned
      const codes = res.body.map((n: any) => n.code).sort();
      expect(codes).toEqual(["NET001", "NET002", "NET003"]);
    });

    it("authentication", async () => {
      const res = await request(app).get("/api/v1/networks");
      expect(res.status).toBe(401);
    });

    it("allows access to viewer role", async () => {
      const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
    });
  });

  // Test GET /networks/:networkCode endpoint
  describe("GET /networks/:networkCode", () => {
    it("get network by code", async () => {
      // Create a test network
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const res = await request(app)
        .get("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.code).toBe("NET001");
      expect(res.body.name).toBe("Test Network");
    });

    it("get network by code: 404 NotFoundError", async () => {
      const res = await request(app)
        .get("/api/v1/networks/NONEXISTENT")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    });

    it("requires authentication", async () => {
      const res = await request(app).get("/api/v1/networks/NET001");
      expect(res.status).toBe(401);
    });
  });

  // Test POST /networks endpoint
  describe("POST /networks", () => {
    it("create network", async () => {
      const newNetwork = {
        code: "NET001",
        name: "New Network",
        description: "A new test network"
      };

      const res = await request(app)
        .post("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(newNetwork);

      expect(res.status).toBe(201);

      const created = await repo.getNetworkByCode("NET001");
      expect(created.name).toBe("New Network");
    });

    it("create network: 409 ConflictError", async () => {
      // Create a test network
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const newNetwork = {
        code: "NET001",
        name: "Duplicate Network",
        description: "This should fail"
      };

      const res = await request(app)
        .post("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(newNetwork);

      expect(res.status).toBe(409);
    });

    it("requires authentication", async () => {
      const newNetwork = {
        code: "NET001",
        name: "New Network",
        description: "A new test network"
      };

      const res = await request(app)
        .post("/api/v1/networks")
        .send(newNetwork);

      expect(res.status).toBe(401);
    });

    it("allows access to operator role", async () => {
      const newNetwork = {
        code: "NET001",
        name: "New Network",
        description: "A new test network"
      };

      const res = await request(app)
        .post("/api/v1/networks")
        .set("Authorization", `Bearer ${operatorToken}`)
        .send(newNetwork);

      expect(res.status).toBe(201);
    });

    it("denies access to viewer role", async () => {
      const newNetwork = {
        code: "NET001",
        name: "New Network",
        description: "A new test network"
      };

      const res = await request(app)
        .post("/api/v1/networks")
        .set("Authorization", `Bearer ${viewerToken}`)
        .send(newNetwork);

      expect(res.status).toBe(403);
    });
  });

  describe("PATCH /networks/:networkCode", () => {
    it("update network name", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const updateData = {
        name: "Updated Network",
        description: "Updated description"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(updateData);

      expect(res.status).toBe(200);
      expect(res.body.name).toBe("Updated Network");
      expect(res.body.description).toBe("Updated description");

      // Verify network was updated
      const updated = await repo.getNetworkByCode("NET001");
      expect(updated.name).toBe("Updated Network");
    });

    it("updates network code", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const updateData = {
        code: "NEWCODE",
        name: "Updated Network"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(updateData);

      expect(res.status).toBe(200);
      expect(res.body.code).toBe("NEWCODE");
      
      const updated = await repo.getNetworkByCode("NEWCODE");
      expect(updated.name).toBe("Updated Network");
      
      try {
        await repo.getNetworkByCode("NET001");
        fail("Should not find network with old code");
      } catch (error) {
        expect(error.message).toContain("Network not found");
      }
    });

    it("update network: 404 NotFoundError", async () => {
      const updateData = {
        name: "Updated Network"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NONEXISTENT")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(updateData);

      expect(res.status).toBe(404);
    });

    it("update network: 409 ConflictError", async () => {
      // Create test networks
      const network1 = new NetworkDAO();
      network1.code = "NET001";
      network1.name = "Network 1";
      network1.description = "Network 1";
      network1.gateways = [];
      await repo.createNetwork(network1);

      const network2 = new NetworkDAO();
      network2.code = "NET002";
      network2.name = "Network 2";
      network2.description = "Network 2";
      network2.gateways = [];
      await repo.createNetwork(network2);

      const updateData = {
        code: "NET002"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`)
        .send(updateData);

      expect(res.status).toBe(409);
    });

    it("requires authentication", async () => {
      const updateData = {
        name: "Updated Network"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .send(updateData);

      expect(res.status).toBe(401);
    });

    it("allows access to operator role", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const updateData = {
        name: "Operator Updated"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${operatorToken}`)
        .send(updateData);

      expect(res.status).toBe(200);
    });

    it("denies access to viewer role", async () => {
      // Create a test network
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const updateData = {
        name: "Viewer Updated"
      };

      const res = await request(app)
        .patch("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${viewerToken}`)
        .send(updateData);

      expect(res.status).toBe(403);
    });
  });

  describe("DELETE /networks/:networkCode", () => {
    it("delete network", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const res = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(204);

      try {
        await repo.getNetworkByCode("NET001");
        fail("Should not find network after deletion");
      } catch (error) {
        expect(error.message).toContain("Network not found");
      }
    });

    it("delete network: 404 NotFoundError", async () => {
      const res = await request(app)
        .delete("/api/v1/networks/NONEXISTENT")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    });

    it("requires authentication", async () => {
      const res = await request(app).delete("/api/v1/networks/NET001");
      expect(res.status).toBe(401);
    });

    it("allows access to operator role", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const res = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${operatorToken}`);

      expect(res.status).toBe(204);
    });

    it("denies access to viewer role", async () => {
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const res = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(403);
    });

    it("delete network: cascades deletion", async () => {
      const gatewayRepo = TestDataSource.getRepository(GatewayDAO);
      const sensorRepo = TestDataSource.getRepository(SensorDAO);
      
      const network = new NetworkDAO();
      network.code = "NET001";
      network.name = "Test Network";
      network.description = "A test network";
      network.gateways = [];
      await repo.createNetwork(network);

      const gateway = new GatewayDAO();
      gateway.macAddress = "00:11:22:33:44:55";
      gateway.name = "Test Gateway";
      gateway.description = "A test gateway";
      gateway.network = network;
      gateway.sensors = [];
      await gatewayRepo.save(gateway);

      const sensor = new SensorDAO();
      sensor.macAddress = "AA:BB:CC:DD:EE:FF";
      sensor.name = "Test Sensor";
      sensor.description = "A test sensor";
      sensor.variable = "temperature";
      sensor.unit = "°C";
      sensor.gateway = gateway;
      await sensorRepo.save(sensor);

      const gatewaysBefore = await gatewayRepo.find();
      const sensorsBefore = await sensorRepo.find();
      expect(gatewaysBefore.length).toBe(1);
      expect(sensorsBefore.length).toBe(1);

      const res = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${adminToken}`);
      
      expect(res.status).toBe(204);
      
      const gatewaysAfter = await gatewayRepo.find();
      const sensorsAfter = await sensorRepo.find();
      expect(gatewaysAfter.length).toBe(0);
      expect(sensorsAfter.length).toBe(0);
      
      try {
        await repo.getNetworkByCode("NET001");
        fail("Should not find network after deletion");
      } catch (error) {
        expect(error.message).toContain("Network not found");
      }
    });
  });
});
