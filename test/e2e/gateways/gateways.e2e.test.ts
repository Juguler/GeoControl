import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import {beforeAllE2e, afterAllE2e, TEST_USERS} from "@test/e2e/lifecycle";
import {NetworkRepository} from "@repositories/networkRepository";
import {NetworkDAO} from "@dao/NetworkDAO";
import {GatewayDAO} from "@dao/GatewayDAO";
import {GatewayRepository} from "@repositories/gatewayRepository";

let adminToken: string;
let viewerToken: string;

beforeEach(async () => {
    await beforeAllE2e();
    adminToken = generateToken(TEST_USERS.admin);
    viewerToken= generateToken(TEST_USERS.viewer);
    await setupData();
});
afterEach(async () => {
    await afterAllE2e();
})

describe ("GET", () => {

    it ("get all gateways: many gateways", async () => {
        const networkCode = "NET01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(2);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual(["00:00:00:00:00:01", "00:00:00:00:00:02"]);
        expect(name).toEqual(["Test Gateway 1","Test Gateway 2"]);
        expect(description).toEqual(["Test Gateway Description 1","Test Gateway Description 2"]);
        expect(sensors).toEqual([undefined,undefined]);
    })
    it ("get all gateways: one gateway", async () => {
        const networkCode = "NET02";
        const res =  await request(app)
            .get(`/api/v1"/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);
        const resNet =  await request(app)
            .get(`/api/v1"/${networkCode}`)
            .set("Authorization", `Bearer ${adminToken}`);
        console.log(resNet.status);
        console.log(resNet.body);
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual(["00:00:00:00:00:03"]);
        expect(name).toEqual(["Test Gateway 3"]);
        expect(description).toEqual(["Test Gateway Description 3"]);
        expect(sensors).toEqual([undefined]);
    });
    it ("get all gateways: empty list", async () => {
        const networkCode = "NET03";
        const res =  await request(app)
            .get(`/api/v1"/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(0);

        const macAddress = res.body.map((u:any) => u.macAddress).sort();
        const name = res.body.map((u:any) => u.name).sort();
        const description = res.body.map((u:any) => u.description).sort();
        const sensors = res.body.map((u:any) => u.sensors).sort();

        expect(macAddress).toEqual([]);
        expect(name).toEqual([]);
        expect(description).toEqual([]);
        expect(sensors).toEqual([[]]);
    });
    it ("get all gateways: unauthorized", async () => {
        const networkCode = "NET01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer invalid`);
        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });
    it ("get all gateways: network not found", async () => {
        const networkCode = "NET05";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });
});
describe ("GET /macAddress", () => {
    it ("get a specific gateways", async () => {
        const networkCode = "NET01";
        const macAddressToFind = "00:00:00:00:00:01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${macAddressToFind}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(200);

        expect(res.body.macAddress).toEqual("00:00:00:00:00:01");
        expect(res.body.name).toEqual("Test Gateway 1");
        expect(res.body.description).toEqual("Test Gateway Description 1");
        expect(res.body.sensors).not.toBeDefined();
    });
    it ("get a specific gateway: gateway not found", async () => {
        const networkCode = "NET01";
        const macAddressToFind = "10:00:00:00:00:01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${macAddressToFind}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });
    it ("get a specific gateway: network not found", async () => {
        const networkCode = "NET05";
        const macAddressToFind = "00:00:00:00:00:01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${macAddressToFind}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });
    it ("get a specific gateway: unauthorized", async () => {
        const networkCode = "NET01";
        const macAddressToFind = "00:00:00:00:00:01";
        const res =  await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${macAddressToFind}`)
            .set("Authorization", `Bearer invalid`);

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/Unauthorized/);
    });
})
describe ("POST", () =>{
    it ("create a new gateway", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:05",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(201);

        const resFind= await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayToCreate.macAddress}`)
        .set("Authorization", `Bearer ${adminToken}`);

        expect(resFind.status).toBe(200);
        expect(resFind.body.name).toMatch(gatewayToCreate.name);
        expect(resFind.body.description).toMatch(gatewayToCreate.description);
        expect(resFind.body.macAddress).toMatch(gatewayToCreate.macAddress);

    });
    it ("create a new gateway: unauthorized", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:05",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer invalid`)
            .send(gatewayToCreate);

        expect(res.status).toBe(401);

    });
    it ("create a new gateway: insufficient rights", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:05",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${viewerToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(403);
    });
    it ("create a new gateway: conflict error", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:01",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(409);
    });
    it ("create a new gateway: invalid input data", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(400);
    });
    it ("create a new gateway: invalid input data missing property macAddress", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(400);
    });
    it ("create a new gateway: invalid input data missing property description", async () => {
        const networkCode = "NET01";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:00",
            "name": "Gateway 3",
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(201);
    });
    it ("create a new gateway: network not found", async () => {
        const networkCode = "NET05";
        const gatewayToCreate = {
            "macAddress": "00:00:00:00:00:00",
            "name": "Gateway 3",
            "description": "description 3"
        }
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToCreate);

        expect(res.status).toBe(404);
    })


})
describe( "PATCH /macAddress", () =>{
    it ("update a gateway" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(204);

        const updatedMac = "00:00:00:00:11:11";
        const resFind = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${updatedMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resFind.status).toBe(200);
        expect(resFind.body.name).toMatch("new gateway name");
        expect(resFind.body.description).toMatch("new gateway description");
        expect(resFind.body.macAddress).toMatch("00:00:00:00:11:11");

        const resNotFound = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resNotFound.status).toBe(404);

    })
    it ("update a gateway: missing property macAddress" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(204);

        const resFind = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resFind.status).toBe(200);
        expect(resFind.body.name).toMatch("new gateway name");
        expect(resFind.body.description).toMatch("new gateway description");
        expect(resFind.body.macAddress).toMatch("00:00:00:00:00:01");
    })
    it ("update a gateway: missing property name" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(204);

        const updatedMac = "00:00:00:00:11:11";
        const resFind = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${updatedMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resFind.status).toBe(200);
        expect(resFind.body.name).toMatch("Test Gateway 1");
        expect(resFind.body.description).toMatch("new gateway description");
        expect(resFind.body.macAddress).toMatch("00:00:00:00:11:11");

        const resNotFound = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resNotFound.status).toBe(404);
    })
    it ("update a gateway: conflict error" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:00:01",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(409);
    })
    it ("update a gateway: unauthorized" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer invalid`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(401);
    })
    it ("update a gateway: insufficientRights" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${viewerToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(403);
    })
    it ("update a gateway: invalid input" , async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(400);
    })
    it ("update a gateway: network not found", async () => {
        const networkCode = "NET05";
        const gatewayMac = "00:00:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(404);
    })
    it ("update a gateway: gateway not found", async () => {
        const networkCode = "NET05";
        const gatewayMac = "11:11:00:00:00:01";
        const gatewayToUpdate = {
            "macAddress": "00:00:00:00:11:11",
            "name": "new gateway name",
            "description": "new gateway description"
        };

        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send(gatewayToUpdate);

        expect(res.status).toBe(404);
    })

})
describe("DELETE /macAddress", () => {
    it("delete a gateway", async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";

        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(204);

        const resFindGateway = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
             .set("Authorization", `Bearer ${adminToken}`);
        expect(resFindGateway.status).toBe(404);

        const resFindNetwork = await request(app)
            .get(`/api/v1/networks/${networkCode}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(resFindNetwork.status).toBe(200);
        expect(resFindNetwork.body.code).toMatch("NET01");
    })
    it ("delete a gateway: unauthorized", async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";

        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer invalid`);

        expect(res.status).toBe(401);
    })
    it ("delete a gateway: insufficient rights", async () => {
        const networkCode = "NET01";
        const gatewayMac = "00:00:00:00:00:01";

        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${viewerToken}`);

        expect(res.status).toBe(403);
    })
    it ("delete a gateway: network not found", async () => {
        const networkCode = "NET06";
        const gatewayMac = "00:00:00:00:00:01";

        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.status).toBe(404);
    })



})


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
