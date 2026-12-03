const { Nodo } = require("../src/Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.tamanio = 0;
    }

    // O(1): igual que agregarAlFinal de ListaEnlazada
    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.frente === null) {
            this.frente = nuevo;
        } else {
            this.final.siguiente = nuevo;
        }
        this.final = nuevo;
        this.tamanio++;
    }

    // O(1): quita la cabeza. Devuelve null si está vacía.
    desencolar() {
        if (this.frente === null) return null;
        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        if (this.frente === null) this.final = null; // quedó vacía
        this.tamanio--;
        return dato;
    }

    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    estaVacia() {
        return this.frente === null;
    }
}

module.exports = { Cola }