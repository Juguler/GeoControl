import * as gatewayController from "@controllers/gatewayController";
import {NetworkDAO as Network} from "@dao/NetworkDAO";
import {GatewayDAO as Gateway} from "@dao/GatewayDAO";
import {GatewayRepository} from "@repositories/gatewayRepository";
import {Gateway as GatewayDTO} from "@models/dto/Gateway"
import {mapGatewayDAOToDTO} from "@services/mapperService";
import {deleteGateway, getGateways} from "@controllers/gatewayController";

jest.mock("@repositories/gatewayRepository");


describe ("GatewayController Integration", ()=>{

    const network: Network={
        id:1,
        code:"Net01",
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


    });
    it("getGatewaysByMacAddress: macAddress not valid", async()=>{

    });
    it("getGatewaysByMacAddress: not found", async()=>{

    });
    it("getAllGateways",async()=>{
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            getAllGateways: jest.fn().mockResolvedValue([gateway,gateway1]),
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

    it("getAllGateways: network not found", async()=>{});
    it("getAllGateways: empty list", async()=>{});
    it("deleteGateway", async()=>{
        const mockDelete = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(()=>({
            deleteGateway: mockDelete,
        }));

        await gatewayController.deleteGateway(network.code,gateway.macAddress);

        expect(mockDelete).toHaveBeenCalledWith(network.code,gateway.macAddress);
    })
    it ("deleteGateway: network not found", async()=>{});
    it("deleteGateways: macAddress not found", async()=>{});
    it("deleteGateways: macAddress invalid", async()=>{});
    it("createGateway", async()=>{});
    it("updateGateway", async()=>{});





})