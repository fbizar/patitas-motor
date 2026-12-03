const { Nodo } = require("../src/Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.tamanio = 0;
    }
    // 1 < 2 < 3 < 4
    apilar(dato){
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.tamanio++;
    }
    //
    desapilar(){
        if (this.tope === null) return null;
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.tamanio--;
        return dato;
    }
    verTope(){
        return this.tope === null ? null : this.tope.nuevo;
    }

    estaVacia() {
        return this.tope === null;
    }
}

module.exports = { Pila }