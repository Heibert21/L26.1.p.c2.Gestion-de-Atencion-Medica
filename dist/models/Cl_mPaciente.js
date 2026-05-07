import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mPaciente extends Cl_mPersona {
    _tipoAtencion;
    constructor({ nombre, apellido, cedula, sexo, fechaNacimiento, tipoAtencion }) {
        super({
            nombre,
            apellido,
            cedula,
            sexo,
            fechaNacimiento
        });
        this._tipoAtencion = tipoAtencion;
    }
    set tipoAtencion(value) {
        this._tipoAtencion = value;
    }
    get tipoAtencion() {
        return this._tipoAtencion;
    }
    costoBase() {
        if (this.tipoAtencion === 1)
            return 30; // Procedimiento
        if (this.tipoAtencion === 2)
            return 10; // Consulta
        if (this.tipoAtencion === 3)
            return 0; // Control
        return 0;
    }
    esMujerJoven() {
        return this.sexo === 'F' && this.edad >= 25 && this.edad <= 50;
    }
    montoDescuento() {
        if (this.esMujerJoven()) {
            return this.costoBase() * 0.40;
        }
        return 0;
    }
    costoFinal() {
        return this.costoBase() - this.montoDescuento();
    }
}
//# sourceMappingURL=Cl_mPaciente.js.map