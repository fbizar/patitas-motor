const { Pila } = require("./Pila.js");
const { RegistroClinico } = require("../src/RegistroClinico.js");

class Editor {
    /**
     * @param {RegistroClinico} registro - Registro clínico
     */
    constructor(registro) {
        this.registro = registro; 
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    // Registra una acción nueva: vacía la pila de rehacer (regla del editor)
    #accionRealizada(accion) {
        if (this.rehacerPila.tamanio > 0)
             this.rehacerPila = new Pila(); // cualquier acción nueva invalida el rehacer
        this.deshacerPila.apilar(accion);
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.#accionRealizada({ tipo: "agregar", mascota, atencion });
    }

    // Elimina la primera atención que cumpla la condición
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (!historial) return false;
        const eliminada = historial.eliminar(condicion);
        if (eliminada === null) return false;
        this.#accionRealizada({ tipo: "eliminar", mascota, atencion: eliminada });
        return true;
    }

    // Aplica el inverso de la última acción y la mueve a la pila de rehacer
    deshacer() {
        const accion = this.deshacerPila.desapilar();
        if (accion === null) return false; // pila vacía: no hace nada, no falla
        this.#invertir(accion);
        this.rehacerPila.apilar(accion);
        return true;
    }

    // Vuelve a aplicar la última acción deshecha
    rehacer() {
        const accion = this.rehacerPila.desapilar();
        if (accion === null) return false;
        this.#aplicar(accion);
        this.deshacerPila.apilar(accion);
        return true;
    }

    #aplicar(accion) {
        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            this.registro.obtenerHistorial(accion.mascota)
                .eliminar(a => a === accion.atencion); // identidad: es el mismo objeto
        }
    }

    #invertir(accion) {
        if (accion.tipo === "agregar") {
            this.registro.obtenerHistorial(accion.mascota)
                .eliminar(a => a === accion.atencion);
        } else {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        }
    }
}

module.exports = { Editor }