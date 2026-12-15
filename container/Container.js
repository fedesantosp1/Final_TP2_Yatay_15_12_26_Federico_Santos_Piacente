import Service from "../services/Service.js";
import Controller from "../controller/Controller.js";

const service = new Service();
const controller = new Controller(service);

export default controller;
