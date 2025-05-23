import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as sensorController from "@controllers/sensorController";
import { UserType } from "@models/UserType";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { mock } from "node:test";

jest.mock("@services/authService");
jest.mock("@controllers/sensorController");

describe("SensorRoutes integration", () => {
  const token = "Bearer faketoken";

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
    (sensorController.getAllSensors as jest.Mock).mockResolvedValue(mockSensors);

    const response = await request(app)
      .get("/api/v1/networks/:networkCode/gateways/:gatewayMac/sensors")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensors);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin, UserType.Operator, UserType.Viewer,
    ]);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
  });

  
});
