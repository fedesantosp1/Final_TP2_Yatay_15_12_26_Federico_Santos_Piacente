class VehiculosController {
  constructor(service) {
    this.service = service;
  }

  postVehiculo = async (req, res) => {
    const { guardado, creado, recomendacion } = await this.service.reportar(req.body || {});
    if (!guardado) {
      return res.status(400).json({ guardado: false });
    }
    res.status(creado ? 201 : 200).json({ guardado, recomendacion });
  };


  getVehiculo = async (req, res) => {
    const vehiculos= await this.service.getVehiculos();
    res.status(200).json(vehiculos);
  };

}

export default VehiculosController;