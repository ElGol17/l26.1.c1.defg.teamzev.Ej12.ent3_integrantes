export default class Cl_mEmpleado {
    _nombre = "";
    _sexo = "";
    _edad = 0;
    _peso = 0;
    constructor({ nombre, sexo, edad, peso }) {
        this._nombre = nombre;
        this._sexo = sexo;
        this._edad = edad;
        this._peso = peso;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get sexo() {
        return this._sexo;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
    get edad() {
        return this._edad;
    }
    set edad(edad) {
        this._edad = edad;
    }
    get peso() {
        return this._peso;
    }
    set peso(peso) {
        this._peso = peso;
    }
}
//# sourceMappingURL=Cl_mEmpleado.js.map