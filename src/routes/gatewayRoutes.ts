import AppError from "@models/errors/AppError";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import {
  createGateway,
  deleteGateway,
  getGatewayByMacAddress,
  getGateways,
  updateGateway,
} from "@controllers/gatewayController";
import { GatewayFromJSON } from "@dto/Gateway";

const router = Router({ mergeParams: true });

// Get all gateways (Any authenticated user)
router.get(
  "",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      res.status(200).json(await getGateways(req.params.networkCode));
    } catch (error) {
      next(error);
    }
  }
);

// Get a specific gateway (Any authenticated user)
router.get(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Viewer, UserType.Operator]),
  async (req, res, next) => {
    try {
      res
        .status(200)
        .json(await getGatewayByMacAddress(req.params.networkCode, req.params.gatewayMac)
        );
    } catch (error) {
      next(error);
    }
  }
);

// Delete a gateway (Admin & Operator)
router.delete(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await deleteGateway(req.params.networkCode, req.params.gatewayMac);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Update a gateway (Admin & Operator)
router.patch(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      res
        .status(204)
        .json(
          await updateGateway(
            req.params.networkCode,
            req.params.gatewayMac,
            req.body
          )
        );
    } catch (e) {
      next(e);
    }
  }
);

// Create a new gateway (Admin & Operator)
router.post(
  "",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await createGateway(req.params.networkCode, req.body);
      res.status(201).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
