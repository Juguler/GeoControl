import { CONFIG } from "@config";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import { createMeasurements } from "@controllers/measurementController";
import {
  getSensorMeasurements,
  getSensorOutlierMeasurements,
  getSensorStats,
  getNetworkSensorsMeasurements,
  getNetworkSensorsOutlierMeasurements,
  getNetworkSensorsStats,
} from "@controllers/measurementController";
import { parseISODateParamToUTC, parseStringArrayParam } from "@utils";

const router = Router();

// Store a measurement for a sensor (Admin & Operator)
router.post(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await createMeasurements(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.body
      );
      res.status(201).send("Measurements created successfully.");
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve measurements for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getSensorMeasurements(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).send(measurements);
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve statistics for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/stats",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getSensorStats(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).send(measurements);
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve only outliers for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/outliers",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getSensorOutlierMeasurements(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).send(measurements);
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve measurements for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/measurements",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getNetworkSensorsMeasurements(
        req.params.networkCode,
        parseStringArrayParam(req.query.sensorMacs),
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).json(measurements);
    } catch (err) {
      next(err);
    }
  }
);
// Retrieve statistics for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/stats",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getNetworkSensorsStats(
        req.params.networkCode,
        parseStringArrayParam(req.query.sensorMacs),
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).json(measurements);
    } catch (err) {
      next(err);
    }
  }
);

// Retrieve only outliers for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/outliers",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      const measurements = await getNetworkSensorsOutlierMeasurements(
        req.params.networkCode,
        parseStringArrayParam(req.query.sensorMacs),
        parseISODateParamToUTC(req.query.startDate),
        parseISODateParamToUTC(req.query.endDate)
      );
      res.status(200).json(measurements);
    } catch (err) {
      next(err);
    }
  }
);

export default router;
