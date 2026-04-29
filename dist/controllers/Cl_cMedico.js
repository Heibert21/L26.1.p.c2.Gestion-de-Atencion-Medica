import Cl_mMedico from "../models/Cl_mMedico.js";
import { pacientesData } from "../models/Cl_Data.js";
export default class Cl_cMedico {
    modelo;
    vista;
    cPaciente;
    constructor(vista, cPaciente) {
        this.modelo = new Cl_mMedico();
        this.vista = vista;
        this.cPaciente = cPaciente;
        // Conexiones bidireccionales
        this.vista.setControlador(this);
        this.cPaciente.ControladorPrincipal(this);
        // Procesar datos iniciales
        pacientesData.forEach((paciente) => {
            this.modelo.procesarPaciente(paciente);
        });
        // Actualizar vista inicial
        this.actualizarVista();
    }
    mostrarFormulario() {
        this.cPaciente.mostrarVista();
    }
    agregarPaciente(paciente) {
        this.modelo.procesarPaciente(paciente);
        this.actualizarVista();
    }
    actualizarVista() {
        this.vista.actualizar(this.modelo.getMontoTotal(), this.modelo.getCntPacientes(), this.modelo.porcProcedimiento(), this.modelo.porcConsulta(), this.modelo.porcControl(), this.modelo.porcDescuento());
    }
}
//# sourceMappingURL=Cl_cMedico.js.map