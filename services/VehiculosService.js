import Vehiculo, { distancia, autonomia } from "../models/Vehiculo.js";

class VehiculosService  {
    constructor(vehiculosDAO, estacionesDAO) {
    this.vehiculosDAO = vehiculosDAO;
    this.estacionesDAO = estacionesDAO;
  }

    reportar = async (datos) => {
      if (!Vehiculo.esValido(datos)) {
        return { guardado: false };
      }

      const nuevo = new Vehiculo(datos);

      const existe = await this.vehiculosDAO.getById(nuevo.id);
      const vehiculo = existe
        ? await this.vehiculosDAO.update(nuevo.id, nuevo)
        : await this.vehiculosDAO.save(nuevo);

      const recomendacion = await this.recomendarEstacion(vehiculo);
      return { guardado: true, creado: !existe, recomendacion };
    };

    recomendarEstacion = async (vehiculo) => {
      if (vehiculo.bateria >= 25) return null;

      const autonomiaRestante = autonomia(vehiculo.bateria);
      const estaciones = await this.estacionesDAO.getAll();

      let mejor = null;
      for (const estacion of estaciones) {
        const d = distancia(vehiculo.x, vehiculo.y, estacion.x, estacion.y);
        const compatible = estacion.conector === vehiculo.conector;
        if (compatible && d <= autonomiaRestante && (mejor === null || d < mejor.distancia)) {
          mejor = {
            idEstacion: estacion.idEstacion,
            nombre: estacion.nombre,
            distancia: d,
            autonomia: autonomiaRestante,
          };
        }
      }
      return mejor;
    };

    getVehiculos = async ()=> {
      return await this.vehiculosDAO.getAll();
    }


}

export default VehiculosService;
