import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as sensorController from "@controllers/sensorController";
import { UserType } from "@models/UserType";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";

jest.mock("@services/authService");
jest.mock("@controllers/sensorController");

describe("SensorRoutes integration", () => {
  const token = "Bearer faketoken";
  const networkCode = "net123";
  const gatewayMac = "00:11:22:33:44:55";

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("get all sensors", async () => {
    const mockSensors: SensorDTO[] = [
      {
        macAddress: "00:00:00:00:00:01",
        name: "Test Sensor",
        description: "Test Sensor Description",
        variable: "temperature",
        unit: "Celsius",
      },
      {
        macAddress: "00:00:00:00:00:02",
        name: "Test Sensor 2",
        description: "Test Sensor 2 Description",
        variable: "Atmospheric Pressure",
        unit: "Pascal",
      },
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockResolvedValue(
      mockSensors
    );

    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensors);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
  });

  it("get all sensors: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("get all sensors: 500 internal error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
      throw new Error("Generic controller failure");
    });

    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Generic controller failure/);
  });

  it("Create sensor", async () => {
    const newSensor = {
      macAddress: "00:00:00:00:00:03",
      name: "New Sensor",
      description: "New Sensor Description",
      variable: "humidity",
      unit: "Percentage",
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", token)
      .send(newSensor);

    expect(response.status).toBe(201);
    expect(response.text).toBe("Sensor created successfully.");
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.createSensor).toHaveBeenCalledWith(
      networkCode,
      gatewayMac,
      newSensor
    );
  });

  it("Create sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("Create sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Insufficient rights to create sensor");
    });

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("Create sensor: 500 internal error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockImplementation(() => {
      throw new Error("Generic controller failure");
    });

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Generic controller failure/);
  });

  it("Get specific sensor", async () => {
    const mockSensor: SensorDTO = {
      macAddress: "00:00:00:00:00:01",
      name: "Test Sensor",
      description: "Test Sensor Description",
      variable: "temperature",
      unit: "Celsius",
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockResolvedValue(mockSensor);

    const response = await request(app)
      .get(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensor);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(sensorController.getSensor).toHaveBeenCalledWith(
      networkCode,
      gatewayMac,
      "00:00:00:00:00:01"
    );
  });

  it("Get specific sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("Get specific sensor: 500 internal error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new Error("Generic controller failure");
    });

    const response = await request(app)
      .get(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Generic controller failure/);
  });

  it("Update sensor", async () => {
    const updatedSensor = {
      name: "Updated Sensor",
      description: "Updated Sensor Description",
      variable: "humidity",
      unit: "Percentage",
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .patch(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token)
      .send(updatedSensor);

    expect(response.status).toBe(204);
    expect(response.text).toBe("");
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      networkCode,
      gatewayMac,
      "00:00:00:00:00:01",
      updatedSensor
    );
  });

  it("Update sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .patch(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("Update sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Insufficient rights to update sensor");
    });

    const response = await request(app)
      .patch(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("Update sensor: 500 internal error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new Error("Generic controller failure");
    });

    const response = await request(app)
      .patch(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Generic controller failure/);
  });

  it("Delete sensor", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.deleteSensor).toHaveBeenCalledWith(
      networkCode,
      gatewayMac,
      "00:00:00:00:00:01"
    );
  });

  it("Delete sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .delete(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("Delete sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Insufficient rights to delete sensor");
    });

    const response = await request(app)
      .delete(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("Delete sensor: 500 internal error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockImplementation(() => {
      throw new Error("Generic controller failure");
    });

    const response = await request(app)
      .delete(
        `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/00:00:00:00:00:01`
      )
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Generic controller failure/);
  });
});
