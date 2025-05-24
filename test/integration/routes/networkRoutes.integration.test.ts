import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as networkController from "@controllers/networkController";
import { Network as NetworkDTO } from "@dto/Network";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@services/authService");
jest.mock("@controllers/networkController");

describe("NetworkRoutes integration", () => {
  const token = "Bearer faketoken";

  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockNetwork: NetworkDTO = {
    code: "NET100",
    name: "Test Network",
    description: "A test network"
  };

  it("get all networks", async () => {
    const multipleMockNetworks = [
      mockNetwork,
      { code: "NET101", name: "Test Network 2", description: "Second test network" },
      { code: "NET102", name: "Test Network 3", description: "Third test network " }
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockResolvedValue(multipleMockNetworks);

    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", token);
    expect(response.status).toBe(200);
    expect(response.body).toEqual(multipleMockNetworks);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  it("create a network", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockResolvedValue(undefined);
    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send(mockNetwork);
    expect(response.status).toBe(201);
    expect(networkController.createNetwork).toHaveBeenCalledWith(mockNetwork);
  });

  it("get network by code", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockResolvedValue(mockNetwork);
    const response = await request(app)
      .get(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token);
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith(mockNetwork.code);
  });

  it("update a network", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockResolvedValue({ ...mockNetwork, name: "Updated Name" });
    const response = await request(app)
      .patch(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token)
      .send({ name: "Updated Name" });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Updated Name");
    expect(networkController.updateNetwork).toHaveBeenCalledWith(mockNetwork.code, { name: "Updated Name"})
  });

  it("delete a network", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockResolvedValue(undefined);
    const response = await request(app)
      .delete(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token);
    expect(response.status).toBe(204);
  });

  it("create network: 409 ConflictError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockRejectedValue(new ConflictError("Network code already in use"));
    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send(mockNetwork);
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Network code already in use/);
  });

  it("get network by code: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockRejectedValue(new NotFoundError("Network not found"));
    const response = await request(app)
      .get(`/api/v1/networks/DOESNOTEXIST`)
      .set("Authorization", token);
    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
  });

  it("create a network: 401 UnauthorizedError", async () => { //Adding three of them separately for 401 may be unnecessary, can't found a better way(?)
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });
    const response = await request(app)
      .post("/api/v1/networks")                 
      .set("Authorization", "Bearer invalid");
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);          //Confused the professor's use of response body match, can be changed later(?)
  });

  it("update a network: 401 UnauthorizedError", async () => { 
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });
    const response = await request(app)
      .patch("/api/v1/networks/${mockNetwork.code}")                 
      .set("Authorization", "Bearer invalid");
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("delete a network: 401 UnauthorizedError", async () => { 
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });
    const response = await request(app)
      .delete("/api/v1/networks/${mockNetwork.code}")                 
      .set("Authorization", "Bearer invalid");
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("create a network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });
    const response = await request(app)
      .post("/api/v1/networks")                 
      .set("Authorization", token);
    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("update a network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });
    const response = await request(app)
      .patch("/api/v1/networks/${mockNetwork.code}")                 
      .set("Authorization", token);
    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("delete a network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });
    const response = await request(app)
      .delete("/api/v1/networks/${mockNetwork.code}")                 
      .set("Authorization", token);
    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("get all networks: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockRejectedValue(new Error("Internal server error"));
    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", token);
    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });

  it("create network: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockRejectedValue(new Error("Internal server error"));
    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send(mockNetwork);
    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });

  it("get network by code: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockRejectedValue(new Error("Internal server error"));
    const response = await request(app)
      .get(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token);
    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });

  it("update network: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockRejectedValue(new Error("Internal server error"));
    const response = await request(app)
      .patch(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token)
      .send({ name: "Updated" });
    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });

  it("delete network: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockRejectedValue(new Error("Internal server error"));
    const response = await request(app)
      .delete(`/api/v1/networks/${mockNetwork.code}`)
      .set("Authorization", token);
    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });

  it("Possible edge case: handle empty request body of POST", async () => {   //Name can be changed later
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockResolvedValue(undefined);
    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send({});
    expect(response.status).toBe(201);
    expect(networkController.createNetwork).toHaveBeenCalledWith({});
  });

  it("Possible edge case: no authorization header", async () => {
  const response = await request(app).get("/api/v1/networks").set("Authorization", "");
  expect(response.status).toBe(500);
  expect(response.body.message).toMatch(/Internal server error/);
  });
});