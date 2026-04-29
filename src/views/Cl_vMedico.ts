import Cl_cMedico from "../controllers/Cl_cMedico.js";
import { I_vMedico } from "../interfaces/I_vMedico.js";

export default class Cl_vMedico implements I_vMedico {
  private controlador!: Cl_cMedico;
  lblMontoTotal: HTMLElement;
  lblCntPacientes: HTMLElement;
  lblPorcProcedimiento: HTMLElement;
  lblPorcConsulta: HTMLElement;
  lblPorcControl: HTMLElement;
  lblPorcDescuento: HTMLElement;
  btAgregarPaciente: HTMLButtonElement;
  vista: HTMLElement | null;

  constructor() {
    this.vista = document.getElementById("body");
    this.lblMontoTotal = document.getElementById("medico_lblMontoTotal") as HTMLElement;
    this.lblCntPacientes = document.getElementById("medico_lblCntPacientes") as HTMLElement;
    this.lblPorcProcedimiento = document.getElementById("medico_lblPorcProcedimiento") as HTMLElement;
    this.lblPorcConsulta = document.getElementById("medico_lblPorcConsulta") as HTMLElement;
    this.lblPorcControl = document.getElementById("medico_lblPorcControl") as HTMLElement;
    this.lblPorcDescuento = document.getElementById("medico_lblPorcDescuento") as HTMLElement;
    this.btAgregarPaciente = document.getElementById("medico_btAgregarPaciente") as HTMLButtonElement;
    this.btAgregarPaciente.onclick = () => this.controlador.mostrarFormulario();
  }

  setControlador(controlador: Cl_cMedico): void {
    this.controlador = controlador;
  }

  actualizar(montoTotal: number,
  cntPacientes: number,
  porcProcedimiento: number,
  porcConsulta: number,
  porcControl: number,
  porcDescuento: number): void {
    this.lblMontoTotal.innerHTML = montoTotal.toFixed(2);
    this.lblCntPacientes.innerHTML = cntPacientes.toString();
    this.lblPorcProcedimiento.innerHTML = porcProcedimiento.toFixed(2);
    this.lblPorcConsulta.innerHTML = porcConsulta.toFixed(2);
    this.lblPorcControl.innerHTML = porcControl.toFixed(2);
    this.lblPorcDescuento.innerHTML = porcDescuento.toFixed(2);
  }


  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
