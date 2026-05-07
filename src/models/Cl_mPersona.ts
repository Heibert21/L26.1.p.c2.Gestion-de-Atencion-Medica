export default class Cl_mPersona {
    private _nombre: string = "";
    private _apellido: string = "";
    private _cedula: number = 0;
    private _sexo: "M" | "F";
    private _fechaNacimiento: string = "";

    constructor({
    nombre,
    apellido,
    cedula,
    sexo,
    fechaNacimiento,
    }: {
    nombre:string;
    apellido:string;
    cedula:number;
    sexo: "M" | "F";
    fechaNacimiento:string;
    }) {
    this._nombre = nombre;
    this._apellido = apellido;
    this._cedula = cedula;
    this._sexo = sexo;
    this._fechaNacimiento = fechaNacimiento;
    }
    set nombre(value: string) {
        this._nombre = value;
    }
    get nombre(): string {
        return this._nombre;
    }
    set apellido(value: string) {
        this._apellido = value;
    }
    get apellido(): string {
        return this._apellido;
    }
    set cedula(value: number) {
        this._cedula = value;
    }
    get cedula(): number {
        return this._cedula;
    }
    set sexo( value:"M" | "F") {
        this._sexo = value;
    }
    get sexo(): "M" | "F" {
        return this._sexo;
    }
    set fechaNacimiento(value: string) {
        this._fechaNacimiento = value;
    }
    get fechaNacimiento(): string{
        return this._fechaNacimiento;
    }
    
    get edad(): number {
    const fechaNac = new Date(this.fechaNacimiento);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }
    return edad;
    }
}