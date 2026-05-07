export default class Cl_mMedico {
    cntPacientes = 0;
    acmontoTotal = 0;
    cntProcedimiento = 0;
    cntConsulta = 0;
    cntControl = 0;
    cntDescuento = 0;
    acdescuento = 0;
    acEdad = 0;
    procesarPaciente(paciente) {
        this.cntPacientes++;
        this.acmontoTotal += paciente.costoFinal();
        this.acdescuento += paciente.montoDescuento();
        this.acEdad += paciente.edad;
        if (paciente.tipoAtencion === 1)
            this.cntProcedimiento++;
        else if (paciente.tipoAtencion === 2)
            this.cntConsulta++;
        else if (paciente.tipoAtencion === 3)
            this.cntControl++;
        if (paciente.esMujerJoven())
            this.cntDescuento++;
    }
    edadPromedio() {
        if (this.cntPacientes === 0)
            return 0;
        return this.acEdad / this.cntPacientes;
    }
    porcProcedimiento() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntProcedimiento / this.cntPacientes) * 100;
    }
    porcConsulta() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntConsulta / this.cntPacientes) * 100;
    }
    porcControl() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntControl / this.cntPacientes) * 100;
    }
    porcDescuento() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntDescuento / this.cntPacientes) * 100;
    }
    getMontoTotal() {
        return this.acmontoTotal;
    }
    getCntPacientes() {
        return this.cntPacientes;
    }
    getDescuento() {
        return this.acdescuento;
    }
}
//# sourceMappingURL=Cl_mMedico.js.map