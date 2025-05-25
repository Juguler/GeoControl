import { createNetworkDTO, mapNetworkDAOToDTO } from "@services/mapperService";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@dao/GatewayDAO";

jest.mock("@services/mapperService", () => {
  const original = jest.requireActual("@services/mapperService");
  return {
    ...original,
    mapGatewayDAOToDTO: jest.fn((gateway: GatewayDAO) => ({
      macAddress: gateway.macAddress,
      name: gateway.name,
      description: gateway.description,
      sensors: []
    }))
  };
});

describe("mapperService - Network part", () => {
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

    it("omit undefined optional fields", () => {        //can be deleted later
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

    it("map a NetworkDAO without optional fields", () => { //can be deleted later
      const dao: NetworkDAO = {
        id: 1,
        code: "NET100",
        name: "Test Network",
        gateways: []
      };
      const dto = mapNetworkDAOToDTO(dao);
      expect(dto).toEqual({ code: "NET100", name: "Test Network" });
    });

    it("should map a NetworkDAO with gateways and sensors to DTO", () => {          //may be unnecessary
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