import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { SensorRepository } from "@repositories/SensorRepository";
import { NetworkRepository } from "@repositories/networkRepository";
import { GatewayRepository } from "@repositories/gatewayRepository";

let gateway: GatewayDAO;
let gatewayNoSensors: GatewayDAO;
let gatewayOneSensor: GatewayDAO;
let network: NetworkDAO;
let sensor: SensorDAO;
let sensor2: SensorDAO;
let sensor3: SensorDAO;

let token: string;
let tokenViewer: string;

beforeAll(async () => {
  await beforeAllE2e();
  token = generateToken(TEST_USERS.admin);
  tokenViewer = generateToken(TEST_USERS.viewer);
  const networkRepo = new NetworkRepository();
  const gatewayRepo = new GatewayRepository();
  const sensorRepo = new SensorRepository();

  network = new NetworkDAO();
  network.code = "test-network";
  network.name = "Test Network";
  network.description = "Test Network Description";
  await networkRepo.createNetwork(network);

  gateway = new GatewayDAO();
  gateway.macAddress = "00:00:00:00:00:01";
  gateway.name = "Test Gateway";
  gateway.description = "Test Gateway Description";
  gateway.network = network;
  await gatewayRepo.createGateway(gateway);

  gatewayNoSensors = new GatewayDAO();
  gatewayNoSensors.macAddress = "00:00:00:00:00:04";
  gatewayNoSensors.name = "Gateway without sensors";
  gatewayNoSensors.description = "Gateway without sensors Description";
  gatewayNoSensors.network = network;
  await gatewayRepo.createGateway(gatewayNoSensors);

  gatewayOneSensor = new GatewayDAO();
  gatewayOneSensor.macAddress = "00:00:00:00:00:05";
  gatewayOneSensor.name = "Gateway with one sensor";
  gatewayOneSensor.description = "Gateway with one sensor Description";
  gatewayOneSensor.network = network;
  await gatewayRepo.createGateway(gatewayOneSensor);

  sensor = new SensorDAO();
  sensor.macAddress = "00:00:00:00:00:02";
  sensor.name = "Sensor 1";
  sensor.description = "Description 1";
  sensor.variable = "temperature";
  sensor.unit = "Celsius";
  await sensorRepo.createSensor(gateway, sensor);

  sensor2 = new SensorDAO();
  sensor2.macAddress = "00:00:00:00:00:03";
  sensor2.name = "Sensor 2";
  sensor2.description = "Description 2";
  sensor2.variable = "humidity";
  sensor2.unit = "Percent";
  await sensorRepo.createSensor(gateway, sensor2);

  sensor3 = new SensorDAO();
  sensor3.macAddress = "00:00:00:00:00:06";
  sensor3.name = "Sensor 3";
  sensor3.description = "Description 3";
  sensor3.variable = "pressure";
  sensor3.unit = "Pascal";
  await sensorRepo.createSensor(gatewayOneSensor, sensor3);
});

afterAll(async () => {
  await afterAllE2e();
});

describe("GET /sensors (e2e)", () => {
  it("Get all sensors of a gateway - 0 iterations", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gatewayNoSensors.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(0);

    const names = res.body.map((s: any) => s.name);

    expect(names).toEqual([]);
  });

  it("Get all sensors of a gateway - N iterations", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);

    const names = res.body.map((s: any) => s.name).sort();

    expect(names).toEqual(["Sensor 1", "Sensor 2"]);
  });

  it("Get all sensors of a gateway - 1 iterations", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gatewayOneSensor.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);

    const names = res.body.map((s: any) => s.name).sort();

    expect(names).toEqual(["Sensor 3"]);
  });

  it("Get all sensors of a gateway: Unauthorized", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer invalid`);

    expect(res.status).toBe(401);
    expect(res.body.name).toMatch(/UnauthorizedError/);
  });

  it("Get all sensors of a gateway: NotFoundError", async () => {
    const wrongMacAddress = "00:00:00:00:00:FF";
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${wrongMacAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.name).toMatch(/NotFoundError/);
  });

  it("Get a sensor by MAC address", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`);

    const res2 = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor2.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.macAddress).toBe(sensor.macAddress);
    expect(res.body.name).toBe(sensor.name);
    expect(res.body.variable).toBe(sensor.variable);
    expect(res.body.unit).toBe(sensor.unit);

    expect(res2.status).toBe(200);
    expect(res2.body.macAddress).toBe(sensor2.macAddress);
    expect(res2.body.name).toBe(sensor2.name);
    expect(res2.body.variable).toBe(sensor2.variable);
    expect(res2.body.unit).toBe(sensor2.unit);
  });

  it("Get a sensor by MAC address: Unauthorized", async () => {
    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer invalid`);

    expect(res.status).toBe(401);
    expect(res.body.name).toMatch(/UnauthorizedError/);
  });

  it("Get a sensor by MAC address: NotFoundError", async () => {
    const wrongMacAddress = "00:00:00:00:00:FF";

    const res = await request(app)
      .get(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${wrongMacAddress}`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.name).toMatch(/NotFoundError/);
  });
});

describe("POST /sensors (e2e)", () => {
  it("Create a sensor", async () => {
    const newSensor = {
      macAddress: "00:00:00:00:00:04",
      name: "New Sensor",
      description: "New Sensor Description",
      variable: "pressure",
      unit: "Pascal",
    };

    const res = await request(app)
      .post(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(newSensor);

    expect(res.status).toBe(201);
    expect(res.text).toBe("Sensor created successfully.");
  });

  it("Create a sensor: BadRequest", async () => {
    const newSensor = {
      macAddress: "", // Missing macAddress
      name: "New Sensor",
      description: "New Sensor Description",
      variable: "pressure",
      unit: "Pascal",
    };
    const res = await request(app)
      .post(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(newSensor);

    expect(res.status).toBe(400);
    expect(res.body.name).toMatch(/Bad Request/);
  });

  it("Create a sensor: Unauthorized", async () => {
    const newSensor = {
      macAddress: "00:00:00:00:00:05",
      name: "Unauthorized Sensor",
      description: "Unauthorized Sensor Description",
      variable: "voltage",
      unit: "Volt",
    };

    const res = await request(app)
      .post(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer invalid`)
      .send(newSensor);

    expect(res.status).toBe(401);
    expect(res.body.name).toMatch(/UnauthorizedError/);
  });

  it("Create a sensor: InsufficientRightsError", async () => {
    const newSensor = {
      macAddress: "00:00:00:00:00:05",
      name: "Insufficient Rights Sensor",
      description: "Insufficient Rights Sensor Description",
      variable: "voltage",
      unit: "Volt",
    };

    const res = await request(app)
      .post(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${tokenViewer}`)
      .send(newSensor);

    expect(res.status).toBe(403);
    expect(res.body.name).toMatch(/InsufficientRightsError/);
  });

  it("Create a sensor: NotFoundError", async () => {
    const newSensor = {
      macAddress: "00:00:00:00:00:06",
      name: "Not Found Sensor",
      description: "Not Found Sensor Description",
      variable: "light",
      unit: "Lux",
    };
    const wrongNetworkCode = "wrong-network";

    const res = await request(app)
      .post(
        `/api/v1/networks/${wrongNetworkCode}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(newSensor);

    expect(res.status).toBe(404);
    expect(res.body.name).toMatch(/NotFoundError/);
  });

  it("Create a sensor: ConflictError", async () => {
    const existingSensor = {
      macAddress: sensor.macAddress,
      name: "Existing Sensor",
      description: "Existing Sensor Description",
      variable: "temperature",
      unit: "Celsius",
    };

    const res = await request(app)
      .post(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(existingSensor);

    expect(res.status).toBe(409);
    expect(res.body.name).toMatch(/ConflictError/);
  });
});

describe("PATCH /sensors (e2e)", () => {
  it("Update a sensor", async () => {
    const updatedSensor = {
      name: "Updated Sensor",
      description: "Updated Sensor Description",
      variable: "pressure",
      unit: "Pascal",
    };

    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(updatedSensor);

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
  });


 it("Update a sensor: BadRequest", async () => {
    const updatedSensor = {
      macAddress: "",
      name: "Bad Request Sensor",
      description: "Bad Request Sensor Description",
      variable: "voltage",
      unit: "Volt",
    };
    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(updatedSensor);

    expect(res.status).toBe(400);
    expect(res.body.name).toMatch(/Bad Request/);
  }
  );
  
  it("Update a sensor: Unauthorized", async () => {
    const updatedSensor = {
      name: "Unauthorized Update Sensor",
      description: "Unauthorized Update Sensor Description",
      variable: "voltage",
      unit: "Volt",
    };

    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer invalid`)
      .send(updatedSensor);

    expect(res.status).toBe(401);
    expect(res.body.name).toMatch(/UnauthorizedError/);
  });

  it("Update a sensor: InsufficientRightsError", async () => {
    const updatedSensor = {
      name: "Insufficient Rights Update Sensor",
      description: "Insufficient Rights Update Sensor Description",
      variable: "voltage",
      unit: "Volt",
    };

    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${tokenViewer}`)
      .send(updatedSensor);

    expect(res.status).toBe(403);
    expect(res.body.name).toMatch(/InsufficientRightsError/);
  });

  it("Update a sensor: NotFoundError", async () => {
    const updatedSensor = {
      name: "Not Found Update Sensor",
      description: "Not Found Update Sensor Description",
      variable: "light",
      unit: "Lux",
    };
    const wrongMacAddress = "00:00:00:00:00:FF";

    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${wrongMacAddress}`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(updatedSensor);

    expect(res.status).toBe(404);
    expect(res.body.name).toMatch(/NotFoundError/);
  });

  it("Update a sensor: ConflictError", async () => {
    const conflictingSensor = {
      macAddress: sensor2.macAddress, // Trying to update with an existing MAC address
      name: "Conflicting Sensor",
      description: "Conflicting Sensor Description",
      variable: "temperature",
      unit: "Celsius",
    };

    const res = await request(app)
      .patch(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`)
      .send(conflictingSensor);

    expect(res.status).toBe(409);
    expect(res.body.name).toMatch(/ConflictError/);
  });
});

describe("DELETE /sensors (e2e)", () => {
  it("Delete a sensor", async () => {
    const res = await request(app)
      .delete(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor.macAddress}`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
  });

  it("Delete a sensor: Unauthorized", async () => {
    const res = await request(app)
      .delete(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor2.macAddress}`
      )
      .set("Authorization", `Bearer invalid`);

    expect(res.status).toBe(401);
    expect(res.body.name).toMatch(/UnauthorizedError/);
  });

  it("Delete a sensor: InsufficientRightsError", async () => {
    const res = await request(app)
      .delete(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${sensor2.macAddress}`
      )
      .set("Authorization", `Bearer ${tokenViewer}`);

    expect(res.status).toBe(403);
    expect(res.body.name).toMatch(/InsufficientRightsError/);
  });

  it("Delete a sensor: NotFoundError", async () => {
    const wrongMacAddress = "00:00:00:00:00:FF";

    const res = await request(app)
      .delete(
        `/api/v1/networks/${network.code}/gateways/${gateway.macAddress}/sensors/${wrongMacAddress}`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.name).toMatch(/NotFoundError/);
  });
});
