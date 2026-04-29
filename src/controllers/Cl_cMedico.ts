import Cl_mMedico from "../models/Cl_mMedico.js";
import Cl_cPaciente from "./Cl_cPaciente.js";
import { I_vMedico } from "../interfaces/I_vMedico.js";
import Cl_mPaciente from "../models/Cl_mPaciente.js";
import { pacientesData } from "../models/Cl_Data.js";

export default class Cl_cMedico {
  private modelo: Cl_mMedico;
  private vista: I_vMedico;
  private cPaciente: Cl_cPaciente;

  constructor(vista: I_vMedico, cPaciente: Cl_cPaciente) {
    this.modelo = new Cl_mMedico();
    this.vista = vista;
    this.cPaciente = cPaciente;

    this.vista.setControlador(this);
    this.cPaciente.ControladorPrincipal(this);

    pacientesData.forEach((paciente) => {
      this.modelo.procesarPaciente(paciente);
    });
    this.actualizarVista();
  }

  mostrarFormulario() {
    this.cPaciente.mostrarVista();
  }

  agregarPaciente(paciente: Cl_mPaciente) {
    this.modelo.procesarPaciente(paciente);
    this.actualizarVista();
  }

  actualizarVista() {
    this.vista.actualizar(
      this.modelo.getMontoTotal(),
      this.modelo.getCntPacientes(),
      this.modelo.porcProcedimiento(),
      this.modelo.porcConsulta(),
      this.modelo.porcControl(),
      this.modelo.porcDescuento()
    );
  }
}
