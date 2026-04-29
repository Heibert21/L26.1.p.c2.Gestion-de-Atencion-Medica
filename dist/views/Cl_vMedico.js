export default class Cl_vMedico {
    controlador;
    lblMontoTotal;
    lblCntPacientes;
    lblPorcProcedimiento;
    lblPorcConsulta;
    lblPorcControl;
    lblPorcDescuento;
    btAgregarPaciente;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.lblMontoTotal = document.getElementById("medico_lblMontoTotal");
        this.lblCntPacientes = document.getElementById("medico_lblCntPacientes");
        this.lblPorcProcedimiento = document.getElementById("medico_lblPorcProcedimiento");
        this.lblPorcConsulta = document.getElementById("medico_lblPorcConsulta");
        this.lblPorcControl = document.getElementById("medico_lblPorcControl");
        this.lblPorcDescuento = document.getElementById("medico_lblPorcDescuento");
        this.btAgregarPaciente = document.getElementById("medico_btAgregarPaciente");
        this.btAgregarPaciente.onclick = () => this.controlador.mostrarFormulario();
    }
    setControlador(controlador) {
        this.controlador = controlador;
    }
    actualizar(montoTotal, cntPacientes, porcProcedimiento, porcConsulta, porcControl, porcDescuento) {
        this.lblMontoTotal.innerHTML = montoTotal.toFixed(2);
        this.lblCntPacientes.innerHTML = cntPacientes.toString();
        this.lblPorcProcedimiento.innerHTML = porcProcedimiento.toFixed(2);
        this.lblPorcConsulta.innerHTML = porcConsulta.toFixed(2);
        this.lblPorcControl.innerHTML = porcControl.toFixed(2);
        this.lblPorcDescuento.innerHTML = porcDescuento.toFixed(2);
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vMedico.js.map