import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mPaciente extends Cl_mPersona {
    private _tipoAtencion: number;

    constructor({nombre,apellido,cedula,sexo,fechaNacimiento,tipoAtencion} : {
    nombre: string;
    apellido: string;
    cedula: string;
    sexo: string;
    fechaNacimiento: string;
    tipoAtencion: number;
    }) {
    super({ nombre, apellido, cedula: Number(cedula), sexo, fechaNacimiento });
    this._tipoAtencion = tipoAtencion;
    }
    get tipoAtencion() { return this._tipoAtencion; }
    set tipoAtencion(v) { this._tipoAtencion = v; }
    
    costoBase(): number {
    if (this._tipoAtencion === 1) return 30; // Procedimiento
    if (this._tipoAtencion === 2) return 10; // Consulta
    if (this._tipoAtencion === 3) return 0;  // Control
    return 0;
    }
    tieneDescuento(): boolean {
    return this.sexo === 'F' && this.edad >= 25 && this.edad <= 50;
    }
    costoFinal(): number {
    let costo = this.costoBase();
    if (this.tieneDescuento()) {
        costo = costo * 0.60;
    }
    return costo;
    }
}
