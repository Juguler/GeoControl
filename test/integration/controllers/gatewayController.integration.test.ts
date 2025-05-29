import * as gatewayController from "@controllers/gatewayController";
import {NetworkDAO as Network} from "@dao/NetworkDAO";
import {GatewayDAO, GatewayDAO as Gateway} from "@dao/GatewayDAO";
import {GatewayRepository} from "@repositories/gatewayRepository";
import {Gateway as GatewayDTO} from "@models/dto/Gateway"
import {mapGatewayDAOToDTO} from "@services/mapperService";
import {deleteGateway, getGateways, updateGateway} from "@controllers/gatewayController";
import {NotFoundError} from "@errors/NotFoundError";
import {NetworkRepository} from "@repositories/networkRepository";
import {InvalidInputError} from "@errors/InvalidInputError";

jest.mock("@repositories/gatewayRepository");
jest.mock("@repositories/networkRepository");


describe ("GatewayController Integration", ()=>{

    const network: Network={
        id:1,
        code:"Net01",
        name:"My Network",
        description:"Network",
        gateways:[],
    }
    const network1: Network={
        id:2,
        code:"Net02",
        name:"My Network",
        description:"Network",
        gateways:[],
    }
    const gateway : Gateway = {
        id:1,
        name:"Gateway",
        macAddress:"00:00:00:00:00:00",
        description:"description",
        network:network,
        sensors:[]
    }
    const gateway1 : Gateway = {
        id:2,
        name:"Gateway1",
        macAddress:"00:00:00:00:00:01",
        description:"description1",
        network:network,
        sensors:[]
    }
    network.gateways.push(gateway);
    network.gateways.push(gateway1);

    const mockGatewayDTO=mapGatewayDAOToDTO(gateway);
    const mockGatewayDTO1=mapGatewayDAOToDTO(gateway1);

    beforeEach(() => {
        jest.clearAllMocks();
    });
    it("getGatewayByMacAddress", async()=>{

        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            getGatewayByMacAddress: jest.fn().mockResolvedValue(gateway),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockResolvedValue(network),
        }));

        const result= await gatewayController.getGatewayByMacAddress(network.code,gateway.macAddress);

        expect(result).toEqual({
            macAddress:mockGatewayDTO.macAddress,
            name:mockGatewayDTO.name,
            description:mockGatewayDTO.description,
            sensors:mockGatewayDTO.sensors,
        });
        expect(result).not.toHaveProperty("id");
        expect(result).not.toHaveProperty("network");
    });
    it("getGatewaysByMacAddress: network not found", async()=>{
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found")),
        }));

        await expect(gatewayController.getGatewayByMacAddress("FakeNet", gateway.macAddress)).rejects.toThrow(NotFoundError);

    });

    it("getAllGateways",async()=>{
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            getAllGateways: jest.fn().mockResolvedValue([gateway,gateway1]),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockResolvedValue(network),
        }));

        const result= await gatewayController.getGateways(network.code);

        expect(result).toHaveLength(2);
        expect(result[0]).toEqual({
            macAddress:mockGatewayDTO.macAddress,
            name:mockGatewayDTO.name,
            description:mockGatewayDTO.description,
            sensors:mockGatewayDTO.sensors,
        });
        expect(result[1]).toEqual({
            macAddress:mockGatewayDTO1.macAddress,
            name:mockGatewayDTO1.name,
            description:mockGatewayDTO1.description,
            sensors:mockGatewayDTO1.sensors,
        });
        expect(result[0]).not.toHaveProperty("id");
        expect(result[0]).not.toHaveProperty("network");
        expect(result[1]).not.toHaveProperty("id");
        expect(result[1]).not.toHaveProperty("network");

    });
    it("getAllGateways: network not found", async()=>{
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found")),
        }));

        await expect(gatewayController.getGateways("FakeNet")).rejects.toThrow(NotFoundError);

    });
    it("getAllGateways: empty list", async()=>{
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            getAllGateways: jest.fn().mockResolvedValue([]),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockResolvedValue(network1),
        }));
        const result= await gatewayController.getGateways(network.code);

        expect(result).toHaveLength(0);
    });

    it("deleteGateway", async()=>{
        const mockDelete = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            deleteGateway: mockDelete,
        }));

        await gatewayController.deleteGateway(network.code,gateway.macAddress);

        expect(mockDelete).toHaveBeenCalledWith(network.code,gateway.macAddress);
    })
    it ("deleteGateway: network not found", async()=>{
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found")),
        }));

        await expect(gatewayController.deleteGateway("FakeNet","00:00:00:00:00:00")).rejects.toThrow(NotFoundError);
    });
    it("deleteGateways: macAddress not found", async()=>{
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            deleteGateway: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found")),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockResolvedValue(network),
        }));

        await expect(gatewayController.deleteGateway("FakeNet","00:00:00:00:00:00")).rejects.toThrow(NotFoundError);


    });
    it("deleteGateways: macAddress invalid", async()=>{
        (NetworkRepository as jest.Mock).mockImplementation(()=>({
            getNetworkByCode: jest.fn().mockResolvedValue(network),
        }));
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            deleteGateway: jest.fn().mockRejectedValue(new InvalidInputError("Mac address not valid")),
        }));


        await expect(gatewayController.deleteGateway("FakeNet","")).rejects.toThrow(InvalidInputError);


    });

    //MISSING UPDATE AND CREATE
})