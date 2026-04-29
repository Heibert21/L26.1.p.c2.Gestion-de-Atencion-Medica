export default class Cl_mPersona {
    private _nombre: string = "";
    private _apellido: string = "";
    private _cedula: number = 0;
    private _sexo: string = "";
    private _fechaNacimiento: string = "";

    constructor({
    nombre,
    apellido,
    cedula,
    sexo,
    fechaNacimiento
    }:{
    nombre: string;
    apellido: string;
    cedula: number;
    sexo: string;
    fechaNacimiento: string
    }) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.cedula = cedula;
    this.sexo = sexo;
    this.fechaNacimiento = fechaNacimiento;
    }

    get nombre() { return this._nombre; }
    set nombre(v) { this._nombre = v; }

    get apellido() { return this._apellido; }
    set apellido(v) { this._apellido = v; }

    get cedula() { return this._cedula; }
    set cedula(v) { this._cedula = v; }

    get sexo() { return this._sexo; }
    set sexo(v) {
    this._sexo = v || "";
    if (this._sexo !== "M" && this._sexo !== "F") {
    this._sexo = "";
    }
    }
    get fechaNacimiento() { return this._fechaNacimiento; }
    set fechaNacimiento(v) { this._fechaNacimiento = v; }

    get edad() {
    const hoy = new Date();
    const nacimiento = new Date(this._fechaNacimiento + "T00:00:00");
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad = edad - 1;
    }
    return edad;
    }
}