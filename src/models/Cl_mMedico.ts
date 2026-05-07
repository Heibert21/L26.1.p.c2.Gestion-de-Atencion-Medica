import Cl_mPaciente from "./Cl_mPaciente.js";

export default class Cl_mMedico {
    private cntPacientes: number = 0;
    private acmontoTotal: number = 0;
    private cntProcedimiento: number = 0;
    private cntConsulta: number = 0;
    private cntControl: number = 0;
    private cntDescuento: number = 0;
    private acdescuento: number = 0;
    private acEdad: number = 0;

    procesarPaciente(paciente: Cl_mPaciente) {
        this.cntPacientes++;
        this.acmontoTotal += paciente.costoFinal();
        this.acdescuento += paciente.montoDescuento();
        this.acEdad += paciente.edad;
        if (paciente.tipoAtencion === 1) this.cntProcedimiento++;
        else if (paciente.tipoAtencion === 2) this.cntConsulta++;
        else if (paciente.tipoAtencion === 3) this.cntControl++;
        if (paciente.esMujerJoven()) this.cntDescuento++;
    }
    edadPromedio(): number {
        if (this.cntPacientes === 0) return 0;
        return this.acEdad / this.cntPacientes;
    }
    porcProcedimiento(): number {
        if (this.cntPacientes === 0) return 0;
        return (this.cntProcedimiento / this.cntPacientes) * 100;
    }
    porcConsulta(): number {
        if (this.cntPacientes === 0) return 0;
        return (this.cntConsulta / this.cntPacientes) * 100;
    }
    porcControl(): number {
        if (this.cntPacientes === 0) return 0;
        return (this.cntControl / this.cntPacientes) * 100;
    }
    porcDescuento(): number {
        if (this.cntPacientes === 0) return 0;
        return (this.cntDescuento / this.cntPacientes) * 100;
    }
    getMontoTotal(): number {
        return this.acmontoTotal;
    }
    getCntPacientes(): number {
        return this.cntPacientes;
    }
    getDescuento(): number {
        return this.acdescuento;
    }
}
