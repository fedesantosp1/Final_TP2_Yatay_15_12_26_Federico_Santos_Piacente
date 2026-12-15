import VehiculosDAO from "../dao/VehiculosDAO.js";
import EstacionesDAO from "../dao/EstacionesDAO.js";
import VehiculosService from "../services/VehiculosService.js";
import VehiculosController from "../controller/VehiculosController.js";

const vehiculosDAO = new VehiculosDAO();
const estacionesDAO = new EstacionesDAO();
const service = new VehiculosService(vehiculosDAO, estacionesDAO);
const controller = new VehiculosController(service);

export default controller;