import { CONFIG } from "@config";
import AppError from "@models/errors/AppError";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import { createMeasurements } from "@controllers/measurementController";
import {
  getSensorMeasurements,
  getSensorOutlierMeasurements,
  getSensorStats,
} from "@controllers/measurementController";

const router = Router();

// Store a measurement for a sensor (Admin & Operator)
router.post(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const measurements = req.body;
    try {
      await createMeasurements(
        networkCode,
        gatewayMac,
        sensorMac,
        measurements
      );
      res.status(201).send({ message: "Measurements created successfully." });
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve measurements for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;
    try {
      const measurements = await getSensorMeasurements(
        sensorMac,
        startDate ? new Date(startDate as string) : undefined,
        endDate ? new Date(endDate as string) : undefined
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
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;
    try {
      const measurements = await getSensorStats(
        sensorMac,
        startDate ? new Date(startDate as string) : undefined,
        endDate ? new Date(endDate as string) : undefined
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
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;
    try {
      const measurements = await getSensorOutlierMeasurements(
        sensorMac,
        startDate ? new Date(startDate as string) : undefined,
        endDate ? new Date(endDate as string) : undefined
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
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

// Retrieve statistics for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/stats",
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

// Retrieve only outliers for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/outliers",
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

export default router;
