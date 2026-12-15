// Toda falla responde { errorMsg } con su código de estado.
// Los errores lanzados con status (ej: validaciones → 400) usan ese código; el resto, 500.
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const errorMsg = status === 500 ? "Error interno del servidor" : err.message;
  res.status(status).json({ errorMsg });
};

export default errorHandler;
