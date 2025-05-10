import AppError from "@models/errors/AppError";
import { Router } from "express";
import {authenticateUser} from "@middlewares/authMiddleware";
import {UserType} from "@models/UserType";
import {deleteGatewayById, getAllGateways, getGatewaysbyNetworkId, updateGateway} from "@controllers/gatewayController";

const router = Router({ mergeParams: true });

// Get all gateways (Any authenticated user)
router.get("",
            authenticateUser([UserType.Admin,UserType.Viewer,UserType.Operator]),
   async (req, res, next) => {
       try{
           res.status(200).json(getAllGateways());
       } catch(e){
           next(e);
       }
});

// Create a new gateway (Admin & Operator)
router.post("", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});

// Get a specific gateway (Any authenticated user)
router.get("/:gatewayMac", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});

// Update a gateway (Admin & Operator)
router.patch("/:gatewayMac", authenticateUser([UserType.Admin,UserType.Viewer]), async (req, res, next) => {
  try{
      const { networkCode, gatewayMac } = req.params as {networkCode: string, gatewayMac: string};
      const { macAddress, name, description } = req.body;
      res.status(200).json(await updateGateway(networkCode,gatewayMac,macAddress,name,description));
  } catch (e) {
      next(e);
  }

});

// Delete a gateway (Admin & Operator)
router.delete("/:gatewayMac",
    authenticateUser([UserType.Admin,UserType.Viewer]),
    async (req, res, next) => {
    try{
        res.status(200).json(await deleteGatewayById(req.params.gatewayMac));
    } catch (e) {
        next (e);
    }

});

//Get all the gateways of a specific network
router.get(
    "/:networkCode",
    authenticateUser([UserType.Admin,UserType.Viewer,UserType.Operator]),
    async(req,res,next)=>{
      try {
        res.status(200).json(await getGatewaysbyNetworkId(req.params.networkCode));
      } catch (e) {
        next(e);
      }
    }
);

export default router;
