import express from "express";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { CONFIG } from "@config";
import { errorHandler } from "@middlewares/errorMiddleware";
import authenticationRouter from "@routes/authenticationRoutes";
import userRouter from "@routes/userRoutes";
import gatewayRouter from "@routes/gatewayRoutes";
import sensorRouter from "@routes/sensorRoutes";
import measurementRouter from "@routes/measurementRoutes";
import networkRouter from "@routes/networkRoutes";
import cors from "cors";
import * as OpenApiValidator from 'express-openapi-validator';


export const app = express();

app.use(express.json());
app.use(cors());

app.use(
  CONFIG.ROUTES.V1_SWAGGER,
  swaggerUi.serve,
  swaggerUi.setup(YAML.load(CONFIG.SWAGGER_V1_FILE_PATH))
);

//validator
/*
app.use(
  OpenApiValidator.middleware({
    apiSpec: CONFIG.SWAGGER_V1_FILE_PATH,
    validateRequests: true, // (default)
    validateResponses: true, // false by default
  }),
);*/

app.use(CONFIG.ROUTES.V1_AUTH, authenticationRouter);
app.use(CONFIG.ROUTES.V1_USERS, userRouter);
app.use(CONFIG.ROUTES.V1_NETWORKS, networkRouter);
app.use(CONFIG.ROUTES.V1_GATEWAYS, gatewayRouter);
app.use(CONFIG.ROUTES.V1_SENSORS, sensorRouter);
app.use(measurementRouter);

//This must always be the last middleware added
app.use(errorHandler); //this is a middleware
//another middleware to be developed-> the one to manage the format of the measurments
//but this is done with SWAGGER DATA VALIDATION

//this is the entry point of the backend
//we are using the express framework

//routes = endpoint

//all the routes are already defined