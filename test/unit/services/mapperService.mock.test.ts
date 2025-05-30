import * as mapperService from "@services/mapperService"
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {Gateway} from "@dto/Gateway";

describe("mapper service", () => {
    const network: NetworkDAO ={
        id:1,
        name:"myNetwork",
        code:"Net1",
        description:"description",
        gateways:[]
    }

    const gateway:GatewayDAO = {
        id : 1,
        name : "myGateway",
        macAddress:"00:00:00:00:00:00",
        description : "description",
        network: network,
        sensors:[]
    }
    network.gateways.push(gateway);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it ("gatewayFromDAOtoDTO",() => {
        const gatewayDTO: Gateway= mapperService.mapGatewayDAOToDTO(gateway);
        expect(gatewayDTO).toEqual({
            macAddress:gateway.macAddress,
            description:gateway.description,
            name:gateway.name,
        });
        expect(gatewayDTO).not.toHaveProperty("network");
        expect(gatewayDTO).not.toHaveProperty("id");
        expect(gatewayDTO).not.toHaveProperty("sensor");
    })

})