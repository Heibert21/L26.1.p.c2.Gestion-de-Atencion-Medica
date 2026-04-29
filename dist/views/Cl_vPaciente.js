export default class Cl_vPaciente {
    controlador;
    inNombre;
    inApellido;
    inCedula;
    inSexo;
    inFechaNacimiento;
    inTipoAtencion;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("paciente");
        this.inNombre = document.getElementById("paciente_inNombre");
        this.inApellido = document.getElementById("paciente_inApellido");
        this.inCedula = document.getElementById("paciente_inCedula");
        this.inSexo = document.getElementById("paciente_inSexo");
        this.inFechaNacimiento = document.getElementById("paciente_inFechaNacimiento");
        this.inTipoAtencion = document.getElementById("paciente_inTipoAtencion");
        this.btCancelar = document.getElementById("paciente_btCancelar");
        this.btAceptar = document.getElementById("paciente_btAceptar");
        this.btAceptar.onclick = () => this.controlador.procesarPaciente();
        this.btCancelar.onclick = () => this.controlador.cancelar();
    }
    setControlador(controlador) {
        this.controlador = controlador;
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get apellido() {
        return this.inApellido.value.trim();
    }
    get cedula() {
        return this.inCedula ? parseInt(this.inCedula.value) : 0;
    }
    get sexo() {
        return this.inSexo.value.trim().toUpperCase();
    }
    get fechaNacimiento() {
        return this.inFechaNacimiento.value;
    }
    get tipoAtencion() {
        return parseInt(this.inTipoAtencion.value, 10);
    }
    limpiarFormulario() {
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inSexo.value = "";
        this.inFechaNacimiento.value = "";
        this.inTipoAtencion.value = "1";
    }
    mostrar() {
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vPaciente.js.map