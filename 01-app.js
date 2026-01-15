// object constructor usando sintaxis de class
// Hace lo mismo que el prototype, pero con,class es más fácil crear un método de esta forma 
class Cliente { // class declaration,MAS POPULARlas clases orientado a objeto se recomiendan q inicien con mayusc, se usa mas esta
    // las clases te permitiran crear prototypes mas sencillo y tendra logica que ofrecen las clases
    constructor(nombre, saldo) {
        // la sintaxis para asignar esto valores al objeto es igual que en el object constructor
        this.nombre = nombre;
        this.saldo = saldo;
    }
    // mostrarInformacion() nombre del metodo, agregado a la clase (al prototype).
    mostrarInformacion() {
        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }

    static bienvenida() { // static pertenece a la clase, no requieren instancia.
        return `Bienvenido al cajero`
    }
}

//Herencia
class Empresa extends Cliente {
    constructor(nombre, saldo, fundada) {
        super(nombre,saldo);  // Llama al constructor de Cliente
        this.fundada = fundada;
    }

    mostrarInformacion() {
        return `${super.mostrarInformacion()} fundada en el año ${this.fundada}`;
    }
}

// Crear instancias
const adri = new Cliente('adri', 400);
console.log(adri.mostrarInformacion());// ✅ Se llama desde el objeto
console.log(adri); // adri es el objeto
console.log(Cliente.bienvenida()); // ✅ Método estático llamado desde la clase

const miEmpresa = new Empresa('Mi Empresa', 100, 2010); // new crear una nueva instancia de una clase
console.log(miEmpresa.mostrarInformacion());// ✅ Ahora funciona, se llama desde la instancia de Empresa
console.log(miEmpresa); // objeto Empresa con nombre, saldo y fundada
console.log(Empresa.bienvenida()); // ✅ También se puede llamar el método estático desde la clase Empresa










// class expression, la misma manera de declarar una clase MENOS USADO
// const Cliente2 = class {
//     constructor(nombre, saldo) {
//         this.nombre = nombre;
//         this.saldo = saldo;

//     }
// }

// const adri2 = new Cliente2();
// console.log(adri2);