import * as mapperService from "@services/mapperService"
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {Gateway} from "@dto/Gateway";
import {createNetworkDTO, mapNetworkDAOToDTO} from "@services/mapperService";

describe("mapper service: Gateway", () => {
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
describe("mapperService - Network", () => {
    describe("createNetworkDTO", () => {
        it("create a DTO with all fields", () => {
            const dto = createNetworkDTO("NET100", "Test Network", "desc", [
                { macAddress: "MAC1", name: "GW1", description: "desc1", sensors: [] }
            ]);
            expect(dto).toEqual({
                code: "NET100",
                name: "Test Network",
                description: "desc",
                gateways: [
                    { macAddress: "MAC1", name: "GW1", description: "desc1", sensors: [] }
                ]
            });
        });

        it("omit undefined optional fields", () => {
            const dto = createNetworkDTO("NET100", "Test Network");
            expect(dto).toEqual({ code: "NET100", name: "Test Network" });
        });
    });

    describe("mapNetworkDAOToDTO", () => {
        it("should map a NetworkDAO with gateways to DTO", () => {
            const dao: NetworkDAO = {
                id: 1,
                code: "NET100",
                name: "Test Network",
                description: "desc",
                gateways: [
                    { id: 2, macAddress: "MAC1", name: "GW1", description: "desc1", network: undefined as any, sensors: [] }
                ]
            };
            const dto = mapNetworkDAOToDTO(dao);
            expect(dto).toEqual({
                code: "NET100",
                name: "Test Network",
                description: "desc",
                gateways: [
                    { macAddress: "MAC1", name: "GW1", description: "desc1" }
                ]
            });
        });

        it("map a NetworkDAO without optional fields", () => {
            const dao: NetworkDAO = {
                id: 1,
                code: "NET100",
                name: "Test Network",
                gateways: []
            };
            const dto = mapNetworkDAOToDTO(dao);
            expect(dto).toEqual({ code: "NET100", name: "Test Network" });
        });

        it("map a NetworkDAO with gateways and sensors to DTO", () => {
            const dao: NetworkDAO = {
                id: 1,
                code: "NET100",
                name: "Test Network",
                description: "desc",
                gateways: [
                    {
                        id: 2,
                        macAddress: "MAC1",
                        name: "GW1",
                        description: "desc1",
                        network: undefined as any,
                        sensors: [
                            {
                                id: 1,
                                macAddress: "SENSOR1",
                                name: "Temperature Sensor",
                                description: "Outdoor temp",
                                variable: "temperature",
                                unit: "°C",
                                gateway: undefined as any,
                                measurements: []
                            }
                        ]
                    }
                ]
            };
            const dto = mapNetworkDAOToDTO(dao);
            expect(dto).toEqual({
                code: "NET100",
                name: "Test Network",
                description: "desc",
                gateways: [
                    {
                        macAddress: "MAC1",
                        name: "GW1",
                        description: "desc1",
                        sensors: [
                            {
                                macAddress: "SENSOR1",
                                name: "Temperature Sensor",
                                description: "Outdoor temp",
                                variable: "temperature",
                                unit: "°C"
                            }
                        ]
                    }
                ]
            });
        });
    });
});