import Cl_cPaciente from "../controllers/Cl_cPaciente.js";
import { I_vPaciente } from "../interfaces/I_vPaciente.js";

export default class Cl_vPaciente implements I_vPaciente {
  private controlador!: Cl_cPaciente;
  inNombre: HTMLInputElement;
  inApellido: HTMLInputElement;
  inCedula: HTMLInputElement;
  inSexo: HTMLSelectElement;
  inFechaNacimiento: HTMLInputElement;
  inTipoAtencion: HTMLSelectElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;

  constructor() {
    this.vista = document.getElementById("paciente") as HTMLElement;

    this.inNombre = document.getElementById("paciente_inNombre") as HTMLInputElement;
    this.inApellido = document.getElementById("paciente_inApellido") as HTMLInputElement;
    this.inCedula = document.getElementById("paciente_inCedula") as HTMLInputElement;
    this.inSexo = document.getElementById("paciente_inSexo") as HTMLSelectElement;
    this.inFechaNacimiento = document.getElementById("paciente_inFechaNacimiento") as HTMLInputElement;
    this.inTipoAtencion = document.getElementById("paciente_inTipoAtencion") as HTMLSelectElement;

    this.btCancelar = document.getElementById("paciente_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("paciente_btAceptar") as HTMLButtonElement;

    this.btAceptar.onclick = () => this.controlador.procesarPaciente();
    this.btCancelar.onclick = () => this.controlador.cancelar();
  }

  setControlador(controlador: Cl_cPaciente): void {
    this.controlador = controlador;
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get apellido(): string {
    return this.inApellido.value.trim();
  }
  get cedula(): number {
    return this.inCedula ? parseInt(this.inCedula.value) : 0;
  }
  get sexo(): string {
    return this.inSexo.value.trim().toUpperCase();
  }
  get fechaNacimiento(): string {
    return this.inFechaNacimiento.value;
  }
  get tipoAtencion(): number {
    return parseInt(this.inTipoAtencion.value, 10);
  }
  limpiarFormulario(): void {
    this.inNombre.value = "";
    this.inApellido.value = "";
    this.inCedula.value = "";
    this.inSexo.value = "";
    this.inFechaNacimiento.value = "";
    this.inTipoAtencion.value = "1";
  }
  mostrar(): void {
    if (this.vista) this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista) this.vista.hidden = true;
  }
}
