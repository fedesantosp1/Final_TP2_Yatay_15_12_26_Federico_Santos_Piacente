class VehiculosDAO {
  data = [];

  getAll = async () => {
    return this.data;
  };

  getById = async (id) => {
    return this.data.find((v) => v.id === id);
  };

  save = async (vehiculo) => {
    this.data.push(vehiculo);
    return vehiculo;
  };

  update = async (id, cambios) => {
    const vehiculo = this.data.find((v) => v.id === id);
    Object.assign(vehiculo, cambios);
    return vehiculo;
  };
}

export default VehiculosDAO;
