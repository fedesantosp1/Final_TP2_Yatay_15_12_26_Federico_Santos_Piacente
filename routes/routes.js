import { Router } from "express";
import controller from "../container/Container.js";

const routes = Router();

routes.post("/vehiculos", controller.postVehiculo);
routes.get("/vehiculos", controller.getVehiculo);


export default routes;
