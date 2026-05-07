import { I_vPaciente } from "../interfaces/I_vPaciente.js";
import Cl_mPaciente from "../models/Cl_mPaciente.js";
import Cl_cMedico from "./Cl_cMedico.js";

export default class Cl_cPaciente {
  private vista: I_vPaciente;
  private controladorPrincipal!: Cl_cMedico;

  constructor(vista: I_vPaciente) {
    this.vista = vista;
    this.vista.setControlador(this);
  }

  ControladorPrincipal(c: Cl_cMedico) {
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
      cedula: this.vista.cedula,
      sexo: this.vista.sexo as "M" | "F",
      fechaNacimiento: this.vista.fechaNacimiento,
      tipoAtencion: this.vista.tipoAtencion
    });

    this.controladorPrincipal.agregarPaciente(paciente);
    this.vista.ocultar();
  }
}
