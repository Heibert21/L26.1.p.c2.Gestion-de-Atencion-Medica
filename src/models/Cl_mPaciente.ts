import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mPaciente extends Cl_mPersona {
    private _tipoAtencion: number;

    constructor({
    nombre,
    apellido,
    cedula,
    sexo,fechaNacimiento
    ,tipoAtencion
    }:{
    nombre: string;
    apellido: string;
    cedula: number;
    sexo: "M" | "F";
    fechaNacimiento: string;
    tipoAtencion: number;
    }) {
    super({ 
    nombre,
    apellido,
    cedula,
    sexo,
    fechaNacimiento 
    });
    this._tipoAtencion = tipoAtencion;
    }
    
    set tipoAtencion(value: number) {
    this._tipoAtencion = value;
    }
    get tipoAtencion(): number {
    return this._tipoAtencion;
    }
    
    costoBase(): number {
    if (this.tipoAtencion === 1) return 30; // Procedimiento
    if (this.tipoAtencion === 2) return 10; // Consulta
    if (this.tipoAtencion === 3) return 0;  // Control
    return 0;
    }
    esMujerJoven(): boolean {
        return this.sexo === 'F' && this.edad >= 25 && this.edad <= 50;
    }

    montoDescuento(): number {
        if (this.esMujerJoven()) {
            return this.costoBase() * 0.40;
        }
        return 0;
    }
    
    costoFinal(): number {
        return this.costoBase() - this.montoDescuento();
    }
}
