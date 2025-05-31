import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

describe("Measurement Routes E2E", () => {
  let adminToken: string;
  let operatorToken: string;
  let viewerToken: string;

  // Test data - use realistic values that might exist
  const networkCode = "TEST_NET";
  const gatewayMac = "AA:BB:CC:DD:EE:FF";
  const sensorMac = "11:22:33:44:55:66";
  const sensorMac2 = "22:33:44:55:66:77";

  // Track created resources for cleanup
  let createdNetworkCode: string;
  let createdGatewayMac: string;
  let createdSensorMacs: string[] = [];

  beforeAll(async () => {
    await beforeAllE2e();

    // Generate tokens for different user types
    adminToken = generateToken(TEST_USERS.admin);
    operatorToken = generateToken(TEST_USERS.operator);
    viewerToken = generateToken(TEST_USERS.viewer);

    // Setup test data
    await setupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await afterAllE2e();
  });

  describe("POST /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const getUrl = () =>
      `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/measurements`;

    it("should create measurements successfully as admin", async () => {
      const measurementData = [
        {
          createdAt: "2025-05-24T16:00:00Z",
          value: 25.5,
        },
      ];

      const res = await request(app)
        .post(getUrl())
        .set("Authorization", `Bearer ${adminToken}`)
        .send(measurementData);

      expect(res.status).toBe(201);
      expect(res.text).toBe("Measurements created successfully.");
    });

    it("should create measurements successfully as operator", async () => {
      const measurementData = [
        {
          createdAt: "2025-05-24T16:15:00Z",
          value: 26.0,
        },
      ];

      const res = await request(app)
        .post(getUrl())
        .set("Authorization", `Bearer ${operatorToken}`)
        .send(measurementData);

      expect(res.status).toBe(201);
      expect(res.text).toBe("Measurements created successfully.");
    });

    it("should reject measurements from viewer user (403)", async () => {
      const measurementData = [
        {
          createdAt: "2025-05-24T16:30:00Z",
          value: 24.8,
        },
      ];

      const res = await request(app)
        .post(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`)
        .send(measurementData);

      expect(res.status).toBe(403);
    });

    it("should reject unauthorized requests (401)", async () => {
      const measurementData = [
        {
          createdAt: "2025-05-24T16:45:00Z",
          value: 23.2,
        },
      ];

      const res = await request(app).post(getUrl()).send(measurementData);

      expect(res.status).toBe(401);
    });

    it("should validate measurement data", async () => {
      const invalidMeasurementData = [
        {
          createdAt: "2025-05-24T17:00:00Z",
          // Missing 'value' field
        },
      ];

      const res = await request(app)
        .post(getUrl())
        .set("Authorization", `Bearer ${adminToken}`)
        .send(invalidMeasurementData);

      // Expect 400 for validation error
      expect(res.status).toBe(400);
    });

    it("should handle future timestamps", async () => {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1);

      const invalidMeasurementData = [
        {
          createdAt: futureDate.toISOString(),
          value: 25.0,
        },
      ];

      const res = await request(app)
        .post(getUrl())
        .set("Authorization", `Bearer ${adminToken}`)
        .send(invalidMeasurementData);

      // Expect 400 for validation error
      expect(res.status).toBe(400);
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const getUrl = () =>
      `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/measurements`;

    beforeAll(async () => {
      // Create some test measurements
      const measurements = [
        { createdAt: "2025-05-24T16:00:00Z", value: 25.5 },
        { createdAt: "2025-05-24T16:15:00Z", value: 26.0 },
        { createdAt: "2025-05-24T16:30:00Z", value: 24.8 },
        { createdAt: "2025-05-24T16:45:00Z", value: 25.2 },
      ];

      for (const measurement of measurements) {
        await request(app)
          .post(getUrl())
          .set("Authorization", `Bearer ${adminToken}`)
          .send(measurement);
      }
    });

    it("should retrieve measurements successfully", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("sensorMacAddress", createdSensorMacs[0]);
      expect(res.body).toHaveProperty("measurements");
      expect(Array.isArray(res.body.measurements)).toBe(true);

      if (res.body.measurements.length > 0) {
        // Check measurement structure
        const measurement = res.body.measurements[0];
        expect(measurement).toHaveProperty("createdAt");
        expect(measurement).toHaveProperty("value");
        expect(measurement).toHaveProperty("isOutlier");
      }
    });

    it("should filter measurements by date range", async () => {
      const startDate = "2025-05-24T16:15:00Z";
      const endDate = "2025-05-24T16:45:00Z";

      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`)
        .query({ startDate, endDate });

      expect(res.status).toBe(200);

      if (res.body.measurements && res.body.measurements.length > 0) {
        // Verify all measurements are within the date range
        res.body.measurements.forEach((measurement: any) => {
          const measurementDate = new Date(measurement.createdAt);
          expect(measurementDate >= new Date(startDate)).toBe(true);
          expect(measurementDate <= new Date(endDate)).toBe(true);
        });
      }
    });

    it("should handle non-existent sensor (404)", async () => {
      const nonExistentUrl = `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/FF:FF:FF:FF:FF:FF/measurements`;

      const res = await request(app)
        .get(nonExistentUrl)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats", () => {
    const getUrl = () =>
      `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/stats`;

    it("should retrieve sensor statistics successfully", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("startDate");
      expect(res.body).toHaveProperty("endDate");
      expect(res.body).toHaveProperty("mean");
      expect(res.body).toHaveProperty("variance");
      expect(res.body).toHaveProperty("upperThreshold");
      expect(res.body).toHaveProperty("lowerThreshold");

      // Verify data types
      expect(typeof res.body.mean).toBe("number");
      expect(typeof res.body.variance).toBe("number");
      expect(typeof res.body.upperThreshold).toBe("number");
      expect(typeof res.body.lowerThreshold).toBe("number");
    });

    it("should filter statistics by date range", async () => {
      const startDate = "2025-05-24T16:00:00Z";
      const endDate = "2025-05-24T16:30:00Z";

      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`)
        .query({ startDate, endDate });

      expect(res.status).toBe(200);
      // Note: Date comparisons might not be exact due to server-side processing
      expect(res.body).toHaveProperty("startDate");
      expect(res.body).toHaveProperty("endDate");
    });

    it("should handle non-existent sensor (404)", async () => {
      const nonExistentUrl = `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/FF:FF:FF:FF:FF:FF/stats`;

      const res = await request(app)
        .get(nonExistentUrl)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers", () => {
    const getUrl = () =>
      `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/outliers`;

    beforeAll(async () => {
      // Create some outlier measurements
      const outlierMeasurements = [
        { createdAt: "2025-05-24T17:00:00Z", value: 1000.1 }, // outlier
        { createdAt: "2025-05-24T17:15:00Z", value: 1.0 },
        { createdAt: "2025-05-24T17:00:00Z", value: 2.0 },
        { createdAt: "2025-05-24T17:15:00Z", value: 3.0 },
        { createdAt: "2025-05-24T17:00:00Z", value: 3.0 },
        { createdAt: "2025-05-24T17:15:00Z", value: 5.0 },
      ];

      await request(app)
        .post(getUrl().replace("/outliers", "/measurements"))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(outlierMeasurements);
    });

    it("should retrieve sensor outliers successfully", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("sensorMacAddress", createdSensorMacs[0]);
      expect(res.body).toHaveProperty("measurements");
      expect(Array.isArray(res.body.measurements)).toBe(true);

      // Check that outliers are marked correctly (if any exist)
      if (res.body.measurements.length > 0) {
        res.body.measurements.forEach((measurement: any) => {
          expect(measurement.isOutlier).toBe(true);
        });
      }
    });

    it("should handle non-existent sensor (404)", async () => {
      const nonExistentUrl = `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/FF:FF:FF:FF:FF:FF/outliers`;

      const res = await request(app)
        .get(nonExistentUrl)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/v1/networks/:networkCode/measurements", () => {
    const getUrl = () => `/api/v1/networks/${createdNetworkCode}/measurements`;

    beforeAll(async () => {
      // Create measurements for second sensor if it exists
      if (createdSensorMacs.length > 1) {
        const measurements = [
          { createdAt: "2025-05-24T18:00:00Z", value: 22.5 },
          { createdAt: "2025-05-24T18:15:00Z", value: 23.0 },
          { createdAt: "2025-05-24T18:30:00Z", value: 21.8 },
          { createdAt: "2025-05-24T18:45:00Z", value: 22.2 },
          { createdAt: "2025-05-24T19:00:00Z", value: 522.0 },
        ];

        await request(app)
          .post(
            `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[1]}/measurements`
          )
          .set("Authorization", `Bearer ${adminToken}`)
          .send(measurements);
      }
    });

    it("should retrieve network measurements for all sensors", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      // The response might be empty if no measurements exist yet
      if (res.body.length > 0) {
        // Check that we have measurements from sensors
        const sensorMacs = res.body.map((item: any) => item.sensorMacAddress);
        expect(sensorMacs).toContain(createdSensorMacs[0]);

        // Check structure of each sensor's measurements
        res.body.forEach((sensorData: any) => {
          expect(sensorData).toHaveProperty("sensorMacAddress");
          expect(sensorData).toHaveProperty("measurements");
          expect(Array.isArray(sensorData.measurements)).toBe(true);
        });
      }
    });

    it("should filter by sensor MAC addresses", async () => {
      const sensorMacsQuery = createdSensorMacs.join(",");

      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`)
        .query({ sensorMacs: sensorMacsQuery });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      if (res.body.length > 0) {
        const returnedSensorMacs = res.body.map(
          (item: any) => item.sensorMacAddress
        );
        returnedSensorMacs.forEach((mac: string) => {
          expect(createdSensorMacs).toContain(mac);
        });
      }
    });

    it("should filter by date range", async () => {
      const startDate = "2025-05-24T16:00:00Z";
      const endDate = "2025-05-24T18:30:00Z";

      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`)
        .query({ startDate, endDate });

      expect(res.status).toBe(200);

      // Verify all measurements are within the date range
      if (Array.isArray(res.body)) {
        res.body.forEach((sensorData: any) => {
          if (sensorData.measurements) {
            sensorData.measurements.forEach((measurement: any) => {
              const measurementDate = new Date(measurement.createdAt);
              expect(measurementDate >= new Date(startDate)).toBe(true);
              expect(measurementDate <= new Date(endDate)).toBe(true);
            });
          }
        });
      }
    });

    it("should return 404 for non-existent network", async () => {
      const invalidNetworkCode = "INVALID_NETWORK_CODE";

      const res = await request(app)
        .get(`/api/v1/networks/${invalidNetworkCode}/measurements`)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/v1/networks/:networkCode/stats", () => {
    const getUrl = () => `/api/v1/networks/${createdNetworkCode}/stats`;

    it("should retrieve network statistics for all sensors", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      // Check structure of statistics if any exist
      if (res.body.length > 0) {
        res.body.forEach((sensorStats: any) => {
          expect(sensorStats).toHaveProperty("sensorMacAddress");
          expect(sensorStats).toHaveProperty("stats");
          expect(sensorStats.stats).toHaveProperty("startDate");
          expect(sensorStats.stats).toHaveProperty("endDate");
          expect(sensorStats.stats).toHaveProperty("mean");
          expect(sensorStats.stats).toHaveProperty("variance");
          expect(sensorStats.stats).toHaveProperty("upperThreshold");
          expect(sensorStats.stats).toHaveProperty("lowerThreshold");
        });
      }
    });

    it("should return 404 for non-existent network", async () => {
      const invalidNetworkCode = "INVALID_NETWORK_CODE";

      const res = await request(app)
        .get(`/api/v1/networks/${invalidNetworkCode}/stats`)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/v1/networks/:networkCode/outliers", () => {
    const getUrl = () => `/api/v1/networks/${createdNetworkCode}/outliers`;

    it("should retrieve network outliers for all sensors", async () => {
      const res = await request(app)
        .get(getUrl())
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      // Check structure and that all measurements are outliers (if any exist)
      res.body.forEach((sensorData: any) => {
        expect(sensorData).toHaveProperty("sensorMacAddress");
        // Only check measurements if the field exists
        if ("measurements" in sensorData) {
          expect(Array.isArray(sensorData.measurements)).toBe(true);

          if (sensorData.measurements.length > 0) {
            sensorData.measurements.forEach((measurement: any) => {
              expect(measurement.isOutlier).toBe(true);
            });
          }
        }
      });
    });

    it("should return 404 for non-existent network", async () => {
      const invalidNetworkCode = "INVALID_NETWORK_CODE";

      const res = await request(app)
        .get(`/api/v1/networks/${invalidNetworkCode}/outliers`)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(404);
    });
  });

  describe("Authentication and Authorization", () => {
    it("should reject requests without authentication where required", async () => {
      // Test POST endpoint (should require auth)
      const res = await request(app)
        .post(
          `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/measurements`
        )
        .send({ createdAt: "2025-05-24T19:00:00Z", value: 25.0 });

      expect(res.status).toBe(401);
    });

    it("should reject requests with invalid token", async () => {
      const res = await request(app)
        .post(
          `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/measurements`
        )
        .set("Authorization", "Bearer invalid-token")
        .send([{ createdAt: "2025-05-24T19:00:00Z", value: 25.0 }]);

      expect(res.status).toBe(401);
    });

    it("should reject expired tokens", async () => {
      // Use a clearly invalid token
      const expiredToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.expired.token";

      const res = await request(app)
        .post(
          `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors/${createdSensorMacs[0]}/measurements`
        )
        .set("Authorization", `Bearer ${expiredToken}`)
        .send([{ createdAt: "2025-05-24T19:00:00Z", value: 25.0 }]);

      expect(res.status).toBe(401);
    });
  });

  // Helper functions for test setup and cleanup
  async function setupTestData() {
    try {
      // Create test network
      let networkRes = await request(app)
        .post("/api/v1/networks")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          code: networkCode,
          name: "Test Network",
          description: "Network for E2E testing",
        });

      if (networkRes.status === 201 || networkRes.status === 200) {
        createdNetworkCode = networkCode;
      } else {
        // Network might already exist, try to use it
        createdNetworkCode = networkCode;
      }

      // Create test gateway
      let gatewayRes = await request(app)
        .post(`/api/v1/networks/${createdNetworkCode}/gateways`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          macAddress: gatewayMac,
          name: "Test Gateway",
          description: "Gateway for E2E testing",
        });

      if (gatewayRes.status === 201 || gatewayRes.status === 200) {
        createdGatewayMac = gatewayMac;
      } else {
        createdGatewayMac = gatewayMac;
      }

      // Create test sensors
      const sensorsToCreate = [
        {
          macAddress: sensorMac,
          name: "Test Sensor 1",
          description: "",
          variable: "temperature",
          unit: "C",
        },
        {
          macAddress: sensorMac2,
          name: "Test Sensor 2",
          description: "",
          variable: "temperature",
          unit: "C",
        },
      ];

      for (const sensor of sensorsToCreate) {
        let sensorRes = await request(app)
          .post(
            `/api/v1/networks/${createdNetworkCode}/gateways/${createdGatewayMac}/sensors`
          )
          .set("Authorization", `Bearer ${adminToken}`)
          .send(sensor);

        if (sensorRes.status === 201 || sensorRes.status === 200) {
          createdSensorMacs.push(sensor.macAddress);
        }
      }

      // Ensure we have at least one sensor
      if (createdSensorMacs.length === 0) {
        createdSensorMacs.push(sensorMac); // Use the intended MAC even if creation failed
      }
    } catch (error) {
      console.warn("Setup data error:", error);
      // Use default values if setup fails
      createdNetworkCode = networkCode;
      createdGatewayMac = gatewayMac;
      createdSensorMacs = [sensorMac];
    }
  }

  async function cleanupTestData() {
    try {
      // Clean up in reverse order of creation
      if (createdNetworkCode) {
        await request(app)
          .delete(`/api/v1/networks/${createdNetworkCode}`)
          .set("Authorization", `Bearer ${adminToken}`);
      }
    } catch (error) {
      // Ignore cleanup errors in tests
      console.warn("Cleanup error:", error);
    }
  }
});
