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
let network: NetworkDAO;
let sensor: SensorDAO;
let sensor2: SensorDAO;

describe("GET /sensors (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await beforeAllE2e();
    token = generateToken(TEST_USERS.admin);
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
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  it("Get all sensors of a gateway", async () => {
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

  //TODO: add test for 401,404 for get sensor by MAC address
  //TODO: add test for post, patch e delete paths
});
