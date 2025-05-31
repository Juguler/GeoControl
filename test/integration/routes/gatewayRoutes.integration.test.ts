import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as gatewayController from "@controllers/gatewayController";
import {Gateway as GatewayDTO} from "@dto/Gateway";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import {UserType} from "@models/UserType";
import {NotFoundError} from "@errors/NotFoundError";
import {ConflictError} from "@errors/ConflictError";
import {InvalidInputError} from "@errors/InvalidInputError";

jest.mock("@services/authService");
jest.mock("@controllers/gatewayController");

describe("GatewayRoutes integration", () => {
    const token = "Bearer faketoken";
    const networkCode= "Net1";

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("get all gateways: 200", async () => {

        const mockGateway:Array<GatewayDTO> = [{
            name: "Gateway 1",
            description: "description 1",
            macAddress:"00:00:00:00:00",
            sensors:[],
        },
        {
            name: "Gateway 2",
            description: "description 2",
            macAddress:"00:00:00:00:01",
            sensors:[],
        },
        {
            name: "Gateway 3",
            description: "description 3",
            macAddress:"00:00:00:00:03",
            sensors:[],
        }];

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateways as jest.Mock).mockResolvedValue(mockGateway);

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGateway);
        expect(authService.processToken).toHaveBeenCalledWith(token, [
            UserType.Admin,
            UserType.Viewer,
            UserType.Operator,
        ]);
        expect(gatewayController.getGateways).toHaveBeenCalled();
    });
    it("get all gateways: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: Invalid token format");
        });

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", "Bearer invalid");

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized: Invalid token format/);

    });
    it("Get all gateways: 404 EntityNotFoundError", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateways as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Entity not found");
        });

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toMatch(/Entity not found/);
    });

    it ("get a gateway by its MacAddress: 200" , async () => {
        const mockGateway:GatewayDTO ={
            name: "Gateway 1",
            description: "description 1",
            macAddress:"00:00:00:00:00",
            sensors:[],
        };

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGatewayByMacAddress as jest.Mock).mockResolvedValue(mockGateway);

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", token);
        console.log(response.body);
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGateway);
        expect(authService.processToken).toHaveBeenCalledWith(token, [
            UserType.Admin,
            UserType.Viewer,
            UserType.Operator,
        ]);
        expect(gatewayController.getGatewayByMacAddress).toHaveBeenCalledWith(networkCode,"00:00:00:00:00");
    });
    it ("get a gateway by its MacAddress: 401 UnauthorizedError" , async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: Invalid token format");
        });

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", "Bearer invalid");

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized: Invalid token format/);
    });
    it ("get a gateway by its MacAddress: 404 EntityNotFoundError" , async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGatewayByMacAddress as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Entity not found");
        });

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toMatch(/Entity not found/);
    });

    it("delete gateway: 204", async () => {

        const mockGateway:GatewayDTO ={
            name: "Gateway 1",
            description: "description 1",
            macAddress:"00:00:00:00:00",
            sensors:[],
        };

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockResolvedValue(undefined);

        const response = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", token);
        expect(response.status).toBe(204);
        expect(authService.processToken).toHaveBeenCalledWith(token, [
            UserType.Admin,
            UserType.Operator,
        ]);
        expect(gatewayController.deleteGateway).toHaveBeenCalledWith(networkCode,"00:00:00:00:00");
    });
    it("delete gateway: 401 UnauthorizedError", async () => {

        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });

        const response = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", "Bearer invalid");

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);

    });
    it("delete gateway: 403 InsufficientRightsError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new InsufficientRightsError("Unauthorized");
        });

        const response = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", token);

        expect(response.status).toBe(403);
        expect(response.body.message).toMatch(/Unauthorized/);

    });
    it ("delete gateway: 404 NotFoundError", async () => {

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Entity not found");
        });

        const response = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00`)
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toMatch(/Entity not found/);
    });

    it ("update gateway: 204", async () => {
        const updatedGateway: Partial<GatewayDTO> = {
            name:"New Gateway 1",
            description:"New description 1",
        };

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockResolvedValue(undefined);

        const response = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00:00`)
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(204);
        expect(authService.processToken).toHaveBeenCalledWith(token, [
            UserType.Admin,
            UserType.Operator,
        ]);
        expect(gatewayController.updateGateway).toHaveBeenCalledWith(networkCode,"00:00:00:00:00:00",updatedGateway);

    });
    it ("update gateway: 400 BadRequest", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockImplementation(()=>{throw new InvalidInputError("/body/xxx' must have required property 'xxx'");});
        const updatedGateway: Partial<GatewayDTO> = {};
        const response = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00:00`)
            .set("Authorization", token)
            .send({});

        expect(response.status).toBe(400);
        expect(response.body.message).toMatch("/body/xxx' must have required property 'xxx'");
    });
    it ("update gateway: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized");
        });
        const updatedGateway: Partial<GatewayDTO> = {};

        const response = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00:00`)
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    it ("update gateway: 404 NotFoundError", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockImplementation(()=>{ throw new NotFoundError("Entity not found")});

        const updatedGateway: Partial<GatewayDTO> = {
            name:"New Gateway 1",
            description:"New description 1",
        };

        const response = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/00:00:00:00:00:00`)
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(404);
        expect(response.body.message).toMatch(/ntity not found/);
    });

    it("create a gateway: 201", async () => {
        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"00:00:00:00",
            sensors:[],
        };

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockResolvedValue(gateway);

        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gateway);

        expect(response.status).toBe(201);
        expect(authService.processToken).toHaveBeenCalledWith(token,[
                UserType.Admin,
                UserType.Operator,
        ]);
        expect(gatewayController.createGateway).toHaveBeenCalledWith(networkCode,gateway);
    });
    it("create a gateway: 400 BadRequest empty body", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockImplementation(()=>{throw  new InvalidInputError("request/body must have required property 'macAddress'")});

        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send({});

        expect(response.status).toBe(400);
        expect(response.body.message).toMatch("request/body must have required property 'macAddress'");
    });
    it("create a gateway: 400 BadRequest", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockImplementation(()=>{throw  new InvalidInputError("request/body/macAddress must NOT have fewer than 1 characters")});

        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"",
            sensors:[],
        };

        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gateway);

        expect(response.status).toBe(400);
        expect(response.body.message).toMatch("request/body/macAddress must NOT have fewer than 1 characters");
    });
    it("create a gateway: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"00:00:00:00",
            sensors:[],
        };
        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", "Bearer invalid")
            .send(gateway);

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);

    });
    it("create a gateway: 403 InsufficientRightsError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new InsufficientRightsError("Insufficient rights to create a gateway");
        });
        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"00:00:00:00",
            sensors:[],
        };
        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gateway);

        expect(response.status).toBe(403);
        expect(response.body.message).toMatch(/Insufficient rights to create a gateway/);
    });
    it("create a gateway: 404 NotFoundError", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockImplementation(()=>{
            throw new NotFoundError("Entity not found");
        });
        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"00:00:00:00",
            sensors:[],
        };
        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gateway);

        expect(response.status).toBe(404);
        expect(response.body.message).toMatch(/Entity not found/);
    });
    it("create a gateway: 409 ConflictError", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockImplementation(()=>{
            throw new ConflictError("Conflict");
        });
        const gateway: GatewayDTO = {
            name: "Gateway",
            description: "Description",
            macAddress:"00:00:00:00",
            sensors:[],
        };
        const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gateway);

        expect(response.status).toBe(409);
        expect(response.body.message).toMatch(/Conflict/);
    });
});