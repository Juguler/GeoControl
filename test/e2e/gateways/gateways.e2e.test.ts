import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import {beforeAllE2e, afterAllE2e, TEST_USERS} from "@test/e2e/lifecycle";
import {NetworkRepository} from "@repositories/networkRepository";
import {NetworkDAO} from "@dao/NetworkDAO";
import {GatewayDAO} from "@dao/GatewayDAO";
import {GatewayRepository} from "@repositories/gatewayRepository";

describe ("GET /gateways", () => {
    let adminToken: string;

    beforeAll(async () => {
        await beforeAllE2e();
        adminToken = generateToken(TEST_USERS.admin);
        await setupData();
    });

    afterAll(async () => {
        await afterAllE2e();
    });
    it ("get all gateways: many gateways", async () => {
        const networkCode = "NET01";
        const res =  await request(app)
            .get(`/api/v1"/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(4);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual(["00:00:00:00:00:01", "00:00:00:00:00:02"]);
        expect(name).toEqual(["Test Gateway 1","Test Gateway 2"]);
        expect(description).toEqual(["Test Gateway Description 1","Test Gateway Description 2"]);
        expect(sensors).toEqual([[],[]]);
    })
    it ("get all gateways: one gateway", async () => {
        const networkCode = "NET02";
        const res =  await request(app)
            .get(`/api/v1"/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(4);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual(["00:00:00:00:00:03"]);
        expect(name).toEqual(["Test Gateway 3"]);
        expect(description).toEqual(["Test Gateway Description 3"]);
        expect(sensors).toEqual([[]]);
    });
    it ("get all gateways: empty list", async () => {
        const networkCode = "NET03";
        const res =  await request(app)
            .get(`/api/v1"/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(4);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual([]);
        expect(name).toEqual([]);
        expect(description).toEqual([]);
        expect(sensors).toEqual([[]]);
    });

    async function setupData(){
        const networkRepo= new NetworkRepository();
        const network1 = new NetworkDAO();
        network1.code = "NET01";
        network1.name = "Test Network 1";
        network1.description = "Test Network Description 1";
        await networkRepo.createNetwork(network1);
        const network2 = new NetworkDAO();
        network2.code = "NET02";
        network2.name = "Test Network 2";
        network2.description = "Test Network Description 2";
        await networkRepo.createNetwork(network2);
        const network3 = new NetworkDAO();
        network3.code = "NET03";
        network3.name = "Test Network 3";
        network3.description = "Test Network Description 3";
        await networkRepo.createNetwork(network3);

        const gatewayRepo = new GatewayRepository();
        const gateway1 = new GatewayDAO();
        gateway1.macAddress = "00:00:00:00:00:01";
        gateway1.name = "Test Gateway 1";
        gateway1.description = "Test Gateway Description 1";
        gateway1.network = network1;
        await gatewayRepo.createGateway(gateway1);
        const gateway2 = new GatewayDAO();
        gateway2.macAddress = "00:00:00:00:00:02";
        gateway2.name = "Test Gateway 2";
        gateway2.description = "Test Gateway Description 2";
        gateway2.network = network1;
        await gatewayRepo.createGateway(gateway2);
        const gateway3 = new GatewayDAO();
        gateway3.macAddress = "00:00:00:00:00:03";
        gateway3.name = "Test Gateway 3";
        gateway3.description = "Test Gateway Description 3";
        gateway3.network = network2;
        await gatewayRepo.createGateway(gateway3);
    }
})
