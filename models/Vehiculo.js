const CONECTORES = ["Tipo2","CCS"];
const esNumero = (valor) => typeof valor === "number" && Number.isFinite(valor);


class Vehiculo{
    
    constructor({id,x,y,bateria,conector}){
        this.id=id;
        this.x=x;
        this.y=y;
        this.bateria=bateria;
        this.conector=conector;
        this.fechaActualizacion =  new Date().toISOString();
    }

    static esValido({id,x,y,bateria,conector}){
        return (
        typeof id === "string" &&
        /^[A-Za-z0-9]{6}$/.test(id) &&
        esNumero(x) &&
        esNumero(y) &&
        esNumero(bateria) &&
        bateria >= 0 &&
        bateria <= 100 &&
        CONECTORES.includes(conector));
    }
}

export function distancia(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

export function autonomia(bateria) {
  return 200 * bateria / 100; // kilómetros
}

export default Vehiculo;

