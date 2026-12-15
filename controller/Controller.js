class Controller {
  constructor(service) {
    this.service = service;
  }

  getAll = async (req, res) => {
    const data = await this.service.getAll();
    res.status(200).json(data);
  };
}

export default Controller;
