import AppError from "@models/errors/AppError";
import { Router } from "express";
import { createSensor } from "@controllers/sensorController";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import {
  getAllSensors,
  getSensor,
  deleteSensor,
  updateSensor,
} from "@controllers/sensorController";

const router = Router({ mergeParams: true });
//mergeParams allows to use parameters and mergeit with the en dpoints?

// Get all sensors (Any authenticated user)
router.get(
  "",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    const { networkCode, gatewayMac } = req.params as {
      networkCode: string;
      gatewayMac: string;
    };
    try {
      res.status(200).json(await getAllSensors(networkCode, gatewayMac));
    } catch (error) {
      next(error);
    }
  }
);

// Create a new sensor (Admin & Operator)
router.post(
  "",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    const { networkCode, gatewayMac } = req.params as {
      networkCode: string;
      gatewayMac: string;
    };
    const { macAddress, name, description, variable, unit } = req.body;
    try {
      await createSensor(
        networkCode,
        gatewayMac,
        macAddress,
        name,
        description,
        variable,
        unit
      );
      res.status(201).send("Sensor created successfully.");
    } catch (error) {
      next(error);
    }
  }
);

// Get a specific sensor (Any authenticated user)
router.get(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params as {
      networkCode: string;
      gatewayMac: string;
      sensorMac: string;
    };
    try {
      res.status(200).json(await getSensor(networkCode, gatewayMac, sensorMac));
    } catch (error) {
      next(error);
    }
  }
);

// Update a sensor (Admin & Operator)
router.patch(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params as {
      networkCode: string;
      gatewayMac: string;
      sensorMac: string;
    };
    const { macAddress, name, description, variable, unit } = req.body;
    try {
      await updateSensor(
        networkCode,
        gatewayMac,
        sensorMac,
        macAddress,
        name,
        description,
        variable,
        unit
      );
      res.status(204).send("Sensor updated successfully.");
    } catch (error) {
      next(error);
    }
  }
);

// Delete a sensor (Admin & Operator)
router.delete(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    const { networkCode, gatewayMac, sensorMac } = req.params as {
      networkCode: string;
      gatewayMac: string;
      sensorMac: string;
    };
    try {
      await deleteSensor(networkCode, gatewayMac, sensorMac);
      res.status(204).send("Sensor deleted successfully.");
    } catch (error) {
      next(error);
    }
  }
);

export default router;
