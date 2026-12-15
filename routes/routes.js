import { Router } from "express";
import controller from "../container/Container.js";

const routes = Router();

// Reemplazar "/" por la ruta que pida el enunciado (ej: "/sensores")
routes.get("/", controller.getAll);

export default routes;
