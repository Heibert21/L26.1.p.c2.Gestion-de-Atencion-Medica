import Cl_mPaciente from "../models/Cl_mPaciente.js";
export default class Cl_cPaciente {
    vista;
    controladorPrincipal;
    constructor(vista) {
        this.vista = vista;
        this.vista.setControlador(this);
    }
    ControladorPrincipal(c) {
        this.controladorPrincipal = c;
    }
    mostrarVista() {
        this.vista.mostrar();
    }
    cancelar() {
        this.vista.ocultar();
    }
    procesarPaciente() {
        if (!this.vista.nombre || !this.vista.apellido || isNaN(this.vista.cedula) || !this.vista.fechaNacimiento) {
            alert("Por favor complete todos los campos obligatorios.");
            return;
        }
        const paciente = new Cl_mPaciente({
            nombre: this.vista.nombre,
            apellido: this.vista.apellido,
            cedula: this.vista.cedula.toString(),
            sexo: this.vista.sexo,
            fechaNacimiento: this.vista.fechaNacimiento,
            tipoAtencion: this.vista.tipoAtencion
        });
        this.controladorPrincipal.agregarPaciente(paciente);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cPaciente.js.map