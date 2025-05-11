import { Router } from "express";
import { getAllNetworks } from "@controllers/networkController";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import {
  createNetwork,
  getNetworkByCode,
  deleteNetwork,
  updateNetwork,
} from "@controllers/networkController";

const router = Router();

// Get all networks (Any authenticated user)
router.get(
  "",
  authenticateUser([UserType.Operator, UserType.Viewer, UserType.Admin]),
  async (req, res, next) => {
    try {
      res.status(200).json(await getAllNetworks());
    } catch (error) {
      next(error);
    }
  }
);

// Create a new network (Admin & Operator)
router.post(
  "",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await createNetwork(req.body);
      res.status(201).send();
    } catch (error) {
      next(error);
    }
  }
);

// Get a specific network (Any authenticated user)
router.get(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const network = await getNetworkByCode(networkCode);
      res.status(200).json(network);
    } catch (error) {
      next(error);
    }
  }
);

// Update a network (Admin & Operator)
router.patch(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const updatedNetwork = await updateNetwork(networkCode, req.body);
      res.status(200).json(updatedNetwork);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a network (Admin & Operator)
router.delete(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      await deleteNetwork(networkCode);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
