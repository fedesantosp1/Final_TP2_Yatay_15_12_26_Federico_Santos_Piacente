// Kit de validaciones para el final de Taller de Programación 2.
// Cada función devuelve true/false. Se usan desde el modelo o el caso de uso,
// y si algo falla se lanza un error con status 400.

// ---------- Expresiones regulares ----------
export const REGEX = {
  // Alfanumérico de longitud exacta (ej: id de sensor de 8 caracteres "SEN4A9X1")
  alfanumerico8: /^[A-Za-z0-9]{8}$/,
  // Alfanumérico solo en mayúsculas, si el enunciado lo exige
  alfanumerico8Mayus: /^[A-Z0-9]{8}$/,
  // Solo letras (con tildes y ñ) y espacios: nombres completos
  soloLetras: /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/,
  // Solo letras, sin espacios (ej: id de cliente "solo letras")
  soloLetrasSinEspacios: /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/,
  // Solo dígitos (teléfonos, códigos numéricos como string)
  soloDigitos: /^\d+$/,
  // Email simple
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  // Fecha YYYY-MM-DD
  fecha: /^\d{4}-\d{2}-\d{2}$/,
  // Timestamp ISO 8601 (ej: "2025-12-01T18:30:00Z" o con milisegundos u offset)
  isoTimestamp: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/,
};

// ---------- Validadores de tipos ----------
export const esStringNoVacio = (v) => typeof v === "string" && v.trim() !== "";

export const esStringMaxLargo = (v, max) => esStringNoVacio(v) && v.length <= max;

// Número real válido: descarta NaN, Infinity y strings como "32.5"
export const esNumeroValido = (v) => typeof v === "number" && Number.isFinite(v);

export const esNumeroPositivo = (v) => esNumeroValido(v) && v > 0;

export const esEnteroPositivo = (v) => Number.isInteger(v) && v > 0;

export const esEnteroEnRango = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;

// Valor dentro de una lista cerrada (ej: TEMPERATURA, HUMEDAD, CO2)
export const esUnoDe = (v, opciones) => opciones.includes(v);

// Timestamp ISO con formato válido y fecha real (rechaza "2025-13-45T99:00:00Z")
export const esTimestampISO = (v) =>
  typeof v === "string" && REGEX.isoTimestamp.test(v) && !Number.isNaN(Date.parse(v));

// Fecha YYYY-MM-DD real (rechaza 2025-02-30)
export const esFechaValida = (v) => {
  if (typeof v !== "string" || !REGEX.fecha.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
};

// Número que llega como string en query params (?n=5): convertir y validar
export const aEnteroPositivo = (v) => {
  const n = Number(v);
  return esEnteroPositivo(n) ? n : null;
};

// ---------- Error con status ----------
export class ErrorValidacion extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.status = 400;
  }
}

// Lanza un ErrorValidacion si la condición no se cumple:
//   validar(esNumeroValido(valor), "valor debe ser numérico");
export const validar = (condicion, mensaje) => {
  if (!condicion) throw new ErrorValidacion(mensaje);
};
