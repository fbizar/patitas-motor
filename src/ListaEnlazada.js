const { Nodo } = require("../src/Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        // Caso borde: la lista estaba vacía, el nuevo nodo es también la cola
        if (this.cola === null) this.cola = nuevo;
        this.tamanio++;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            // Lista vacía: cabeza y cola apuntan al mismo nodo
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
        // O(1): usamos la referencia a la cola, sin recorrer nada
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) return actual.dato;
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;
                // Caso borde: insertamos después de la cola → la cola cambia
                if (nuevo.siguiente === null) this.cola = nuevo;
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }


    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    // Caso: eliminar la cabeza
                    this.cabeza = actual.siguiente;
                } else {
                    // Caso: eliminar intermedio o cola
                    anterior.siguiente = actual.siguiente;
                }
                if (actual === this.cola) {
                    // Caso: eliminar la cola (o el único nodo)
                    this.cola = anterior; // null si era el único nodo ✓
                }
                this.tamanio--;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];
        this.recorrer(dato => resultado.push(dato));
        return resultado;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    tamanioRecursivo() {
        return contarDesde(this.cabeza);
        function contarDesde(nodo) {
            //Caso base: cadena terminada (cola.siguiente)
            return nodo === null ? 0 :
                1 + contarDesde(nodo.siguiente);
        }
    }
    costoTotalRecursivo() {
        return sumarDesde(this.cabeza)
        function sumarDesde(nodo) {
            return nodo === null ? 0 :
                nodo.dato.costo + sumarDesde(nodo.siguiente);
        }
    }
    buscarRecursivo(condicion) {
        return buscarDesde(this.cabeza, condicion);
        function buscarDesde(nodo, condicion) {
            if (nodo === null) return null;      // caso base: no existe
            if (condicion(nodo.dato)) return nodo.dato; // retorno del nodo que cumple la condición
            return buscarDesde(nodo.siguiente, condicion);
        }
    }

    imprimirAlReves() {
        imprimirInverso(this.cabeza);
        function imprimirInverso(nodo) {
            if (nodo === null) return;   // caso base
            imprimirInverso(nodo.siguiente); // primero: TODO el resto
            console.log(nodo.dato);      // después: yo (al RETORNAR)
        }
    }
}

module.exports = { ListaEnlazada }