import Estacion from "../models/Estacion.js";

class EstacionesDAO {
  data = [
    new Estacion({ idEstacion: "E01", nombre: "Centro", x: 15, y: 25, conector: "Tipo2" }),
    new Estacion({ idEstacion: "E02", nombre: "Norte", x: 22, y: 30, conector: "CCS" }),
    new Estacion({ idEstacion: "E03", nombre: "Sur", x: 8, y: 12, conector: "CCS" }),
    new Estacion({ idEstacion: "E04", nombre: "Oeste", x: 50, y: 20, conector: "Tipo2" }),
  ];

  getAll = async () => {
    return this.data;
  };
}

export default EstacionesDAO;