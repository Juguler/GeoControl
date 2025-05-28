import { GatewayRepository} from "@repositories/gatewayRepository";
import {GatewayDAO} from "@dao/GatewayDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import {NetworkDAO} from "@dao/NetworkDAO";
import {UnauthorizedError} from "@errors/UnauthorizedError";
import {InvalidInputError} from "@errors/InvalidInputError";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();

jest.mock("@database", () => ({
    AppDataSource: {
        getRepository: () => ({
            find: mockFind,
            save: mockSave,
            remove: mockRemove
        })
    }
}));

describe("gatewayRepository: mocked database", () => {
    const gatewayRepository = new GatewayRepository();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("find many gateways by networkCode", async () => {

        const network= new NetworkDAO();
        network.code="Net1";

        const gateway1= new GatewayDAO();
        gateway1.macAddress = "00:00:00:00:00:00";
        gateway1.network=network;
        gateway1.name = "Gateway 1";

        const gateway2= new GatewayDAO();
        gateway2.macAddress = "00:00:00:00:00:01";
        gateway2.network=network;
        gateway2.name = "Gateway 2";

        const gateway3= new GatewayDAO();
        gateway3.macAddress = "00:00:00:00:00:02";
        gateway3.network=network;
        gateway3.name = "Gateway 3";

        mockFind.mockResolvedValue([gateway1, gateway2, gateway3]);

        const result=await gatewayRepository.getAllGateways("Net1");

        expect(result).toHaveLength(3);
        expect(result[0]).toEqual(gateway1);
        expect(result[0].network).toEqual(network);
        expect(result[1]).toEqual(gateway2);
        expect(result[1].network).toEqual(network);
        expect(result[2]).toEqual(gateway3);
        expect(result[2].network).toEqual(network);
    });

    it("find many gateways by networkCode: network not find", async () => {

        const network= new NetworkDAO();
        network.code="Net5";

        mockFind.mockImplementation(() => {throw new NotFoundError("Network not found");});

        await expect(gatewayRepository.getAllGateways("Net5")).rejects.toThrow(NotFoundError);
    });

    it("find a gateway by macAddress", async () => {

       const network= new NetworkDAO();
       network.code="Net1";

       const gateway= new GatewayDAO();
       gateway.macAddress = "00:00:00:00:00:00";
       gateway.network=network;
       gateway.name = "Gateway";

       mockFind.mockResolvedValue([gateway]);

       const result=await gatewayRepository.getGatewayByMacAddress("Net1","00:00:00:00:00:00");

       expect(result).toEqual(gateway);
    });

    it("find a gateway by macAddress: network not found", async () => {

        mockFind.mockImplementation(() => {throw new NotFoundError("Network not found");});

        await expect(gatewayRepository.getGatewayByMacAddress("Net2", "00:00:00:00:00:00")).rejects.toThrow(NotFoundError);
    });

    it("find a gateway by macAddress: macAddress not found", async () => {

        mockFind.mockImplementation(() => {throw new NotFoundError("Network not found");});

        await expect(gatewayRepository.getGatewayByMacAddress("Net1", "00:00:00:00:00:01")).rejects.toThrow(NotFoundError);
    });

    it("find a gateway by macAddress: input invalid", async () => {

        const network= new NetworkDAO();
        network.code="Net1";

        const gateway= new GatewayDAO();
        gateway.macAddress = "00:00:00:00:00:00";
        gateway.network=network;
        gateway.name = "Gateway";

        mockFind.mockResolvedValue([]);

        await expect(gatewayRepository.getGatewayByMacAddress("Net1", "")).rejects.toThrow(InvalidInputError);
    });

    it("update a gateway", async () => {

        const network= new NetworkDAO();
        network.code="Net1";
        const network2 = new NetworkDAO();
        network2.code="Net2";

        const gateway= new GatewayDAO();
        gateway.macAddress = "00:00:00:00:00:00";
        gateway.network=network;
        gateway.name = "Gateway";

        const updatedGateway: Partial<GatewayDAO>={
            name:"newGatewayName",
            description:"newDescription",
            network:network2
        }

        const expectedGateway= new GatewayDAO();
        expectedGateway.network=network2;
        expectedGateway.macAddress="00:00:00:00:00:00";
        expectedGateway.name="newGatewayName";
        expectedGateway.description="newDescription";

        mockFind.mockResolvedValue([gateway]);
        mockSave.mockResolvedValue(expectedGateway);


        const result=await gatewayRepository.updateGateway("Net1","00:00:00:00:00:00",updatedGateway);

        expect(result).toEqual(expectedGateway);
    });

    it("update a gateway: network not found", async () => {

        const network= new NetworkDAO();
        network.code="Net1";
        const network2 = new NetworkDAO();
        network2.code="Net2";

        const gateway= new GatewayDAO();
        gateway.macAddress = "00:00:00:00:00:00";
        gateway.network=network;
        gateway.name = "Gateway";

        const updatedGateway: Partial<GatewayDAO>={
            name:"newGatewayName",
            description:"newDescription",
            network:network2
        }

        const expectedGateway= new GatewayDAO();
        expectedGateway.network=network2;
        expectedGateway.macAddress="00:00:00:00:00:00";
        expectedGateway.name="newGatewayName";
        expectedGateway.description="newDescription";

        mockFind.mockResolvedValue([]);

        await expect(gatewayRepository.updateGateway("Net3", "00:00:00:00:00:00", updatedGateway)).rejects.toThrow(NotFoundError);
    });

    it("update a gateway: gateway not found", async () => {

        const network= new NetworkDAO();
        network.code="Net1";
        const network2 = new NetworkDAO();
        network2.code="Net2";

        const gateway= new GatewayDAO();
        gateway.macAddress = "00:00:00:00:00:00";
        gateway.network=network;
        gateway.name = "Gateway";

        const updatedGateway: Partial<GatewayDAO>={
            name:"newGatewayName",
            description:"newDescription",
            network:network2
        }

        const expectedGateway= new GatewayDAO();
        expectedGateway.network=network2;
        expectedGateway.macAddress="00:00:00:00:00:00";
        expectedGateway.name="newGatewayName";
        expectedGateway.description="newDescription";

        mockFind.mockResolvedValue([]);

        await expect(gatewayRepository.updateGateway("Net1", "00:00:00:00:00:02", updatedGateway)).rejects.toThrow(NotFoundError);
    });

    it("update a gateway: invalid macaddress input", async () => {

        const network= new NetworkDAO();
        network.code="Net1";
        const network2 = new NetworkDAO();
        network2.code="Net2";

        const gateway= new GatewayDAO();
        gateway.macAddress = "00:00:00:00:00:00";
        gateway.network=network;
        gateway.name = "Gateway";

        const updatedGateway: Partial<GatewayDAO>={
            name:"newGatewayName",
            description:"newDescription",
            network:network2
        }

        const expectedGateway= new GatewayDAO();
        expectedGateway.network=network2;
        expectedGateway.macAddress="00:00:00:00:00:00";
        expectedGateway.name="newGatewayName";
        expectedGateway.description="newDescription";

        mockFind.mockResolvedValue([]);

        await expect(gatewayRepository.updateGateway("Net1", "", updatedGateway)).rejects.toThrow(InvalidInputError);
    });

    it("createGateway", async()=>{

        const network= new NetworkDAO();
        network.code="Net1";

        mockFind.mockResolvedValue([]);

        const gateway=new GatewayDAO();
        gateway.macAddress="00:00:00:00:00";
        gateway.network=network;
        gateway.name="Gateway";
        gateway.description="Description";

        mockSave.mockResolvedValue([gateway]);

        const result = await gatewayRepository.createGateway(gateway);

        expect(result[0]).toBeInstanceOf(GatewayDAO);
        expect(result[0].name).toBe("Gateway");
        expect(result[0].description).toBe("Description");
        expect(result[0].macAddress).toBe("00:00:00:00:00");
        expect(result[0].network).toBeInstanceOf(NetworkDAO);
        expect(result[0].network).toEqual(network);
        expect(mockSave).toHaveBeenCalledWith(gateway);
    }); //problem here, the function returns an array

    it("createGateway: gateway already created", async()=>{

        const network= new NetworkDAO();
        network.code="Net1";

        const gateway=new GatewayDAO();
        gateway.macAddress="00:00:00:00:00";
        gateway.network=network;
        gateway.name="Gateway";
        gateway.description="Description";

        mockFind.mockResolvedValue([gateway]);
        mockSave.mockResolvedValue([gateway]);

        await expect(gatewayRepository.createGateway(gateway)).rejects.toThrow(ConflictError);
    });

    it("createGateway: macAddress not valid", async()=>{

        const network= new NetworkDAO();
        network.code="Net1";

        const gateway=new GatewayDAO();
        gateway.macAddress="";
        gateway.network=network;
        gateway.name="Gateway";
        gateway.description="Description";

        mockFind.mockResolvedValue([]);
        mockSave.mockResolvedValue([]);

        await expect(gatewayRepository.createGateway(gateway)).rejects.toThrow(InvalidInputError);
    });

});

