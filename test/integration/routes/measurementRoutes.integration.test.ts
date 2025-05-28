import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as measurementController from "@controllers/measurementController";
import { UserType } from "@models/UserType";
import { Measurement as MeasurementDTO } from "@models/dto/Measurement";
import { Stats as StatsDTO } from "@models/dto/Stats";
import { Measurements as MeasurementsDTO } from "@models/dto/Measurements";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";

jest.mock("@services/authService");
jest.mock("@controllers/measurementController");

const mockedAuthService = authService as jest.Mocked<typeof authService>;
const mockedMeasurementController = measurementController as jest.Mocked<
  typeof measurementController
>;

describe("MeasurementRoutes integration", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  
  describe("POST /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const url =
      "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";
    const measurementData = [
      {
        createdAt: "2025-05-24T16:00:00Z",
        value: 25.5,
      },
    ];

    it("should create measurements successfully for admin user", async () => {
      // Mock successful authentication for admin user (processToken resolves without error)
      mockedAuthService.processToken.mockResolvedValue(undefined);

      mockedMeasurementController.createMeasurements.mockResolvedValue(
        undefined
      );

      const response = await request(app)
        .post(url)
        .set("Authorization", "Bearer valid-admin-token")
        .send(measurementData)
        .expect(201);

      expect(response.text).toBe("Measurements created successfully.");
      expect(
        mockedMeasurementController.createMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        measurementData
      );
    });

    it("should create measurements successfully for operator user", async () => {
      // Mock successful authentication for operator user
      mockedAuthService.processToken.mockResolvedValue(undefined);

      mockedMeasurementController.createMeasurements.mockResolvedValue(
        undefined
      );

      const response = await request(app)
        .post(url)
        .set("Authorization", "Bearer valid-operator-token")
        .send(measurementData)
        .expect(201);

      expect(response.text).toBe("Measurements created successfully.");
    });

    it("should return 401 for unauthorized user", async () => {
      // Mock authentication failure (unauthorized)
      mockedAuthService.processToken.mockRejectedValue(
        new UnauthorizedError("Unauthorized: No token provided")
      );

      await request(app).post(url).send(measurementData).expect(401);
    });

    it("should return 403 for insufficient rights (e.g., viewer user)", async () => {
      // Mock authentication failure (insufficient rights)
      mockedAuthService.processToken.mockRejectedValue(
        new InsufficientRightsError("Forbidden: Insufficient rights")
      );

      await request(app)
        .post(url)
        .set("Authorization", "Bearer viewer-token")
        .send(measurementData)
        .expect(403);
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const url =
      "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";

    // Updated mock to expect ISO string dates in response
    const mockMeasurements: MeasurementsDTO = {
      sensorMacAddress: "11:22:33:44:55:66",
      measurements: [
        {
          createdAt: new Date("2025-05-24T16:00:00Z"),
          value: 25.5,
          isOutlier: false,
        },
        {
          createdAt: new Date("2025-05-24T16:15:00Z"),
          value: 26.0,
          isOutlier: false,
        },
      ],
    };

    beforeEach(() => {
      // Mock successful authentication for GET requests (if auth is required)
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve measurements successfully", async () => {
      mockedMeasurementController.getSensorMeasurements.mockResolvedValue(
        mockMeasurements
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response, not Date objects
      const expectedResponse = {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: "2025-05-24T16:00:00.000Z",
            value: 25.5,
            isOutlier: false,
          },
          {
            createdAt: "2025-05-24T16:15:00.000Z",
            value: 26.0,
            isOutlier: false,
          },
        ],
      };

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getSensorMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        undefined, // startDate
        undefined // endDate
      );
    });

    it("should retrieve measurements with date filters", async () => {
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";
      mockedMeasurementController.getSensorMeasurements.mockResolvedValue(
        mockMeasurements
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: "2025-05-24T16:00:00.000Z",
            value: 25.5,
            isOutlier: false,
          },
          {
            createdAt: "2025-05-24T16:15:00.000Z",
            value: 26.0,
            isOutlier: false,
          },
        ],
      };

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getSensorMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        expect.any(Date), // parsed startDate
        expect.any(Date) // parsed endDate
      );
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats", () => {
    const url =
      "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/stats";
    const mockStats: StatsDTO = {
      startDate: new Date("2025-05-24T00:00:00Z"),
      endDate: new Date("2025-05-24T23:59:59Z"),
      mean: 25.75,
      variance: 0.0625,
      upperThreshold: 26.25,
      lowerThreshold: 25.25,
    };

    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve sensor statistics successfully", async () => {
      mockedMeasurementController.getSensorStats.mockResolvedValue(mockStats);

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = {
        startDate: "2025-05-24T00:00:00.000Z",
        endDate: "2025-05-24T23:59:59.000Z",
        mean: 25.75,
        variance: 0.0625,
        upperThreshold: 26.25,
        lowerThreshold: 25.25,
      };

      expect(response.body).toEqual(expectedResponse);
      expect(mockedMeasurementController.getSensorStats).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        undefined,
        undefined
      );
    });

    it("should retrieve sensor statistics with date filters", async () => {
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";
      mockedMeasurementController.getSensorStats.mockResolvedValue(mockStats);

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      expect(mockedMeasurementController.getSensorStats).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        expect.any(Date),
        expect.any(Date)
      );
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers", () => {
    const url =
      "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/outliers";
    const mockOutliers: MeasurementsDTO = {
      sensorMacAddress: "11:22:33:44:55:66",
      measurements: [
        {
          createdAt: new Date("2025-05-24T14:00:00Z"),
          value: 45.0,
          isOutlier: true,
        },
        {
          createdAt: new Date("2025-05-24T15:00:00Z"),
          value: 5.0,
          isOutlier: true,
        },
      ],
    };

    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve sensor outliers successfully", async () => {
      mockedMeasurementController.getSensorOutlierMeasurements.mockResolvedValue(
        mockOutliers
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: "2025-05-24T14:00:00.000Z",
            value: 45.0,
            isOutlier: true,
          },
          {
            createdAt: "2025-05-24T15:00:00.000Z",
            value: 5.0,
            isOutlier: true,
          },
        ],
      };

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getSensorOutlierMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        undefined,
        undefined
      );
    });

    it("should retrieve outliers with date filters", async () => {
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";
      mockedMeasurementController.getSensorOutlierMeasurements.mockResolvedValue(
        mockOutliers
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      expect(
        mockedMeasurementController.getSensorOutlierMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        "AA:BB:CC:DD:EE:FF",
        "11:22:33:44:55:66",
        expect.any(Date),
        expect.any(Date)
      );
    });
  });

  describe("GET /api/v1/networks/:networkCode/measurements", () => {
    const url = "/api/v1/networks/NET001/measurements";
    const mockNetworkMeasurements: MeasurementsDTO[] = [
      {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: new Date("2025-05-24T16:00:00Z"),
            value: 25.5,
            isOutlier: false,
          },
        ],
        stats: {
          mean: 25.5,
          variance: 0,
          upperThreshold: 25.5,
          lowerThreshold: 25.5,
        },
      },
      {
        sensorMacAddress: "66:55:44:33:22:11",
        measurements: [
          {
            createdAt: new Date("2025-05-24T16:00:00Z"),
            value: 24.8,
            isOutlier: false,
          },
        ],
        stats: {
          mean: 24.8,
          variance: 0,
          upperThreshold: 24.8,
          lowerThreshold: 24.8,
        },
      },
    ];

    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve network measurements successfully", async () => {
      mockedMeasurementController.getNetworkSensorsMeasurements.mockResolvedValue(
        mockNetworkMeasurements
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = [
        {
          sensorMacAddress: "11:22:33:44:55:66",
          measurements: [
            {
              createdAt: "2025-05-24T16:00:00.000Z",
              value: 25.5,
              isOutlier: false,
            },
          ],
          stats: {
            mean: 25.5,
            variance: 0,
            upperThreshold: 25.5,
            lowerThreshold: 25.5,
          },
        },
        {
          sensorMacAddress: "66:55:44:33:22:11",
          measurements: [
            {
              createdAt: "2025-05-24T16:00:00.000Z",
              value: 24.8,
              isOutlier: false,
            },
          ],
          stats: {
            mean: 24.8,
            variance: 0,
            upperThreshold: 24.8,
            lowerThreshold: 24.8,
          },
        },
      ];

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getNetworkSensorsMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        undefined, // sensorMacs
        undefined, // startDate
        undefined // endDate
      );
    });

    it("should retrieve network measurements with sensor filter", async () => {
      const sensorMacs = ["11:22:33:44:55:66", "66:55:44:33:22:11"];
      const filteredMeasurements = mockNetworkMeasurements.filter((m) =>
        sensorMacs.includes(m.sensorMacAddress)
      );
      mockedMeasurementController.getNetworkSensorsMeasurements.mockResolvedValue(
        filteredMeasurements
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          sensorMacs: sensorMacs.join(","),
        })
        .expect(200);

      expect(
        mockedMeasurementController.getNetworkSensorsMeasurements
      ).toHaveBeenCalledWith("NET001", sensorMacs, undefined, undefined);
    });

    it("should retrieve network measurements with all filters", async () => {
      const sensorMacs = ["11:22:33:44:55:66"];
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";

      mockedMeasurementController.getNetworkSensorsMeasurements.mockResolvedValue(
        mockNetworkMeasurements
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          sensorMacs: sensorMacs.join(","),
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      expect(
        mockedMeasurementController.getNetworkSensorsMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        sensorMacs,
        expect.any(Date),
        expect.any(Date)
      );
    });
  });
  
  describe("GET /api/v1/networks/:networkCode/stats", () => {
    const url = "/api/v1/networks/NET001/stats";
    const mockNetworkStats: { sensorMacAddress: string; stats: StatsDTO }[] = [
      {
        sensorMacAddress: "11:22:33:44:55:66",
        stats: {
          startDate: new Date("2025-05-24T00:00:00Z"),
          endDate: new Date("2025-05-24T23:59:59Z"),
          mean: 25.75,
          variance: 0.0625,
          upperThreshold: 26.25,
          lowerThreshold: 25.25,
        },
      },
      {
        sensorMacAddress: "11:22:33:44:55:77",
        stats: {
          startDate: new Date("2025-05-24T00:00:00Z"),
          endDate: new Date("2025-05-24T23:59:59Z"),
          mean: 24.8,
          variance: 0.04,
          upperThreshold: 25.2,
          lowerThreshold: 24.4,
        },
      },
    ];

    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve network statistics successfully", async () => {
      mockedMeasurementController.getNetworkSensorsStats.mockResolvedValue(
        mockNetworkStats
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = [
        {
          sensorMacAddress: "11:22:33:44:55:66",
          stats: {
            startDate: "2025-05-24T00:00:00.000Z",
            endDate: "2025-05-24T23:59:59.000Z",
            mean: 25.75,
            variance: 0.0625,
            upperThreshold: 26.25,
            lowerThreshold: 25.25,
          },
        },
        {
          sensorMacAddress: "11:22:33:44:55:77",
          stats: {
            startDate: "2025-05-24T00:00:00.000Z",
            endDate: "2025-05-24T23:59:59.000Z",
            mean: 24.8,
            variance: 0.04,
            upperThreshold: 25.2,
            lowerThreshold: 24.4,
          },
        },
      ];

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getNetworkSensorsStats
      ).toHaveBeenCalledWith("NET001", undefined, undefined, undefined);
    });

    it("should retrieve network statistics with date filters", async () => {
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";
      mockedMeasurementController.getNetworkSensorsStats.mockResolvedValue(
        mockNetworkStats
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      expect(
        mockedMeasurementController.getNetworkSensorsStats
      ).toHaveBeenCalledWith(
        "NET001",
        undefined,
        expect.any(Date),
        expect.any(Date)
      );
    });
  });

  describe("GET /api/v1/networks/:networkCode/outliers", () => {
    const url = "/api/v1/networks/NET001/outliers";
    const mockNetworkOutliers: MeasurementsDTO[] = [
      {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: new Date("2025-05-24T14:00:00Z"),
            value: 45.0,
            isOutlier: true,
          },
          {
            createdAt: new Date("2025-05-24T15:00:00Z"),
            value: 5.0,
            isOutlier: true,
          },
        ],
      },
    ];

    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should retrieve network outliers successfully", async () => {
      mockedMeasurementController.getNetworkSensorsOutlierMeasurements.mockResolvedValue(
        mockNetworkOutliers
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      // Expect ISO string dates in the response
      const expectedResponse = [
        {
          sensorMacAddress: "11:22:33:44:55:66",
          measurements: [
            {
              createdAt: "2025-05-24T14:00:00.000Z",
              value: 45.0,
              isOutlier: true,
            },
            {
              createdAt: "2025-05-24T15:00:00.000Z",
              value: 5.0,
              isOutlier: true,
            },
          ],
        },
      ];

      expect(response.body).toEqual(expectedResponse);
      expect(
        mockedMeasurementController.getNetworkSensorsOutlierMeasurements
      ).toHaveBeenCalledWith("NET001", undefined, undefined, undefined);
    });

    it("should retrieve network outliers with filters", async () => {
      const sensorMacs = ["11:22:33:44:55:66"];
      const startDate = "2025-05-24T00:00:00Z";
      const endDate = "2025-05-24T23:59:59Z";

      mockedMeasurementController.getNetworkSensorsOutlierMeasurements.mockResolvedValue(
        mockNetworkOutliers
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({
          sensorMacs: sensorMacs.join(","),
          startDate: startDate,
          endDate: endDate,
        })
        .expect(200);

      expect(
        mockedMeasurementController.getNetworkSensorsOutlierMeasurements
      ).toHaveBeenCalledWith(
        "NET001",
        sensorMacs,
        expect.any(Date),
        expect.any(Date)
      );
    });
  });

  describe("Error handling", () => {
    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should handle malformed JSON in POST request", async () => {
      const url =
        "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";

      await request(app)
        .post(url)
        .set("Authorization", "Bearer valid-admin-token")
        .set("Content-Type", "application/json")
        .send("{ invalid json }")
        .expect(400);
    });
  });

  describe("Query parameter parsing", () => {
    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should return 400 for invalid date query parameters", async () => {
      const url = "/api/v1/networks/NET001/measurements";
      mockedMeasurementController.getNetworkSensorsMeasurements.mockResolvedValue(
        []
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query([
          {
            startDate: "invalid-date",
            endDate: "2025-05-24T23:59:59Z",
          },
        ])
        .expect(400);
    });

    it("should return 400 for empty sensorMacs query parameter", async () => {
      const url = "/api/v1/networks/NET001/measurements";

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({ sensorMacs: "" })
        .expect(400);
    });

    it("should handle multiple sensor MAC addresses", async () => {
      const url = "/api/v1/networks/NET001/measurements";
      const sensorMacs = [
        "11:22:33:44:55:66",
        "66:55:44:33:22:11",
        "AA:BB:CC:DD:EE:FF",
      ];
      mockedMeasurementController.getNetworkSensorsMeasurements.mockResolvedValue(
        []
      );

      await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .query({ sensorMacs: sensorMacs.join(",") })
        .expect(200);

      expect(
        mockedMeasurementController.getNetworkSensorsMeasurements
      ).toHaveBeenCalledWith("NET001", sensorMacs, undefined, undefined);
    });
  });

  describe("Response format validation", () => {
    beforeEach(() => {
      mockedAuthService.processToken.mockResolvedValue(undefined);
    });

    it("should return measurements with proper Date objects", async () => {
      const url =
        "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";
      const measurements: MeasurementsDTO = {
        sensorMacAddress: "11:22:33:44:55:66",
        measurements: [
          {
            createdAt: new Date("2025-05-24T16:00:00Z"),
            value: 23.5,
            isOutlier: false,
          },
        ],
      };
      mockedMeasurementController.getSensorMeasurements.mockResolvedValue(
        measurements
      );

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      expect(response.body).toHaveProperty("sensorMacAddress");
      expect(response.body).toHaveProperty("measurements");
      expect(response.body.measurements[0]).toHaveProperty("createdAt");
      expect(response.body.measurements[0]).toHaveProperty("value", 23.5);
      expect(response.body.measurements[0]).toHaveProperty("isOutlier", false);
    });

    it("should return stats with proper statistical calculations", async () => {
      const url =
        "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/stats";
      const stats: StatsDTO = {
        startDate: new Date("2025-05-24T00:00:00Z"),
        endDate: new Date("2025-05-24T23:59:59Z"),
        mean: 25.0,
        variance: 4.0,
        upperThreshold: 29.0,
        lowerThreshold: 21.0,
      };
      mockedMeasurementController.getSensorStats.mockResolvedValue(stats);

      const response = await request(app)
        .get(url)
        .set("Authorization", "Bearer valid-token")
        .expect(200);

      expect(response.body).toHaveProperty("mean", 25.0);
      expect(response.body).toHaveProperty("variance", 4.0);
      expect(response.body).toHaveProperty("upperThreshold", 29.0);
      expect(response.body).toHaveProperty("lowerThreshold", 21.0);
    });
  });

  describe("Authentication and Authorization edge cases", () => {
    it("should handle expired tokens", async () => {
      const url =
        "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";

      // Mock authentication failure for expired token
      mockedAuthService.processToken.mockRejectedValue(
        new UnauthorizedError("Unauthorized: jwt expired")
      );

      await request(app)
        .post(url)
        .set("Authorization", "Bearer expired-token")
        .send([{ value: 25.5, createdAt: new Date() }])
        .expect(401);
    });

    it("should handle malformed authorization headers", async () => {
      const url =
        "/api/v1/networks/NET001/gateways/AA:BB:CC:DD:EE:FF/sensors/11:22:33:44:55:66/measurements";

      // Mock authentication failure for malformed token
      mockedAuthService.processToken.mockRejectedValue(
        new UnauthorizedError("Unauthorized: Invalid token format")
      );

      await request(app)
        .post(url)
        .set("Authorization", "InvalidFormat token")
        .send({ value: 25.5, createdAt: new Date() })
        .expect(401);
    });
  });
});
