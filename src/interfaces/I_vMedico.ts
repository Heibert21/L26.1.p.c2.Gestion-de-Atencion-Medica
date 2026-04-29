import Cl_cMedico from "../controllers/Cl_cMedico.js";

export interface I_vMedico {
  setControlador(controlador: Cl_cMedico): void;
  actualizar(montoTotal: number,
    cntPacientes: number,
    porcProcedimiento: number,
    porcConsulta: number,
    porcControl: number,
    porcDescuento: number): void;
}
