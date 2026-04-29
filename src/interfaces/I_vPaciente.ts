import Cl_cPaciente from "../controllers/Cl_cPaciente.js";

export interface I_vPaciente {
  setControlador(controlador: Cl_cPaciente): void;
  get nombre(): string;
  get apellido(): string;
  get cedula(): number;
  get sexo(): string;
  get fechaNacimiento(): string;
  get tipoAtencion(): number;
  mostrar(): void;
  ocultar(): void;
}
