import { GatewayRepository } from "@repositories/gatewayRepository";
import {GatewayDAO} from "@dao/GatewayDAO";
import {
    initializeTestDataSource,
    closeTestDataSource,
    TestDataSource
} from "@test/setup/test-datasource";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import {createGateway} from "@controllers/gatewayController";
import {NetworkDAO} from "@dao/NetworkDAO";
import {NetworkRepository} from "@repositories/networkRepository";
import * as net from "node:net";

beforeEach(async () => {
    await initializeTestDataSource();
    await setupData();
});

afterEach(async () => {
    await TestDataSource.getRepository(GatewayDAO).clear();
    await closeTestDataSource();
});


describe("GatewayRepository: SQLite in-memory", () => {
    const gatewayRepository = new GatewayRepository();
    const networkRepository = new NetworkRepository();
    it ("create a gateway", async () => {
        const network= await networkRepository.getNetworkByCode("NET01");

        const gateway: GatewayDAO=new GatewayDAO();
        gateway.macAddress= "00:00:00:00:00:FF";
        gateway.description="Created gateway description";
        gateway.name= "Created Gateway";
        gateway.network= network;

        await gatewayRepository.createGateway(gateway);

        const res= await gatewayRepository.getGatewayByMacAddress("NET01","00:00:00:00:00:FF");

        expect(res.macAddress).toEqual("00:00:00:00:00:FF");
        expect(res.name).toEqual("Created Gateway");
        expect(res.description).toEqual("Created gateway description");
        expect(res.sensors).toEqual(undefined);

    })
    it ("get all gateways", async () => {

        const res= await gatewayRepository.getAllGateways("NET01");

        expect(res).toHaveLength(2);

        const macAddress = res.map((u:any) => u.macAddress).sort();
        const name = res.map((u:any) => u.name).sort();
        const description = res.map((u:any) => u.description).sort();
        const sensors = res.map((u:any) => u.sensors).sort();
        const network = res.map((u:any) => u.network).sort();

        expect(macAddress).toEqual(["00:00:00:00:00:01", "00:00:00:00:00:02"]);
        expect(name).toEqual(["Test Gateway 1","Test Gateway 2"]);
        expect(description).toEqual(["Test Gateway Description 1","Test Gateway Description 2"]);
        expect(sensors).toEqual([undefined,undefined]);

    })
    it ("get a gateway", async () => {
        const res= await gatewayRepository.getGatewayByMacAddress("NET01","00:00:00:00:00:01");

        expect(res.macAddress).toEqual("00:00:00:00:00:01");
        expect(res.name).toEqual("Test Gateway 1");
        expect(res.description).toEqual("Test Gateway Description 1");
        expect(res.sensors).toEqual(undefined);
    })
    it ("delete a gateway", async () => {
        await gatewayRepository.deleteGateway("NET01","00:00:00:00:00:01");

        await expect(gatewayRepository.getGatewayByMacAddress("NET01","00:00:00:00:00:01")).rejects.toThrow(NotFoundError);
    })
    it ("update a gateway", async () => {
        const gatewayChanges: Partial<GatewayDAO>=
        {
            macAddress : "00:00:00:00:00:FF",
            description : "Updated gateway description",
            name : "Updated Gateway",
        };

        await gatewayRepository.updateGateway("NET01","00:00:00:00:00:01",gatewayChanges);

        await expect(gatewayRepository.getGatewayByMacAddress("NET01","00:00:00:00:00:01")).rejects.toThrow(NotFoundError);

        const res= await gatewayRepository.getGatewayByMacAddress("NET01","00:00:00:00:00:FF");

        expect(res.macAddress).toEqual("00:00:00:00:00:FF");
        expect(res.name).toEqual("Updated Gateway");
        expect(res.description).toEqual("Updated gateway description");
        expect(res.sensors).toEqual(undefined);


    })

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