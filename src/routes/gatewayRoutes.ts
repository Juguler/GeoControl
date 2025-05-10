import AppError from "@models/errors/AppError";
import { Router } from "express";
import {authenticateUser} from "@middlewares/authMiddleware";
import {UserType} from "@models/UserType";
import {
    createGateway,
    deleteGateway,
    getGatewayByMacAddress,
    getGateways,
    updateGateway
} from "@controllers/gatewayController";
import {GatewayFromJSON} from "@dto/Gateway";

const router = Router({ mergeParams: true });

// Get all gateways (Any authenticated user)
router.get("",
            authenticateUser([UserType.Admin,UserType.Viewer,UserType.Operator]),
   async (req, res, next) => {
       try{
           const {networkCode} = req.params as {networkCode:string};
           res.status(200).json(getGateways(networkCode));
       } catch(e){
           next(e);
       }
});

// Get a specific gateway (Any authenticated user)
router.get("/:gatewayMac", authenticateUser([UserType.Admin,UserType.Viewer,UserType.Operator]),(req, res, next) => {
    try{
        const { networkCode, gatewayMac } = req.params as {networkCode: string, gatewayMac: string};
        res.status(200).json(getGatewayByMacAddress(networkCode,gatewayMac));
    } catch (e) {
        next (e);
    }
});

// Delete a gateway (Admin & Operator)
router.delete("/:gatewayMac",
    authenticateUser([UserType.Admin,UserType.Viewer]),
    async (req, res, next) => {
        try{
            const { networkCode, gatewayMac } = req.params as {networkCode: string, gatewayMac: string};
            res.status(200).json(await deleteGateway(networkCode,gatewayMac));
        } catch (e) {
            next (e);
        }
    });

// Update a gateway (Admin & Operator)
router.patch("/:gatewayMac", authenticateUser([UserType.Admin,UserType.Viewer]), async (req, res, next) => {
  try{
      const { networkCode, gatewayMac } = req.params as {networkCode: string, gatewayMac: string};
      const gateway  = GatewayFromJSON(req.body);
      res.status(200).json(await updateGateway(networkCode,gatewayMac,gateway));
  } catch (e) {
      next(e);
  }
});

// Create a new gateway (Admin & Operator)
router.post("", authenticateUser([UserType.Admin,UserType.Viewer]),async (req, res, next) => {
    try{
        const {networkCode} = req.params as {networkCode:string};
        const gateway  = GatewayFromJSON(req.body);
        res.status(200).json(await createGateway(networkCode,gateway));
    } catch (e){
        next(e);
    }
});

export default router;
