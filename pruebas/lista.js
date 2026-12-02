const { ListaEnlazada } = require("../src/ListaEnlazada");

const vacunacion = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const control = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const limpieza = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

function verificar(lista, esperado, etiqueta) {
    const datos = lista.aArreglo();
    const cabezaOk = esperado.length === 0 ? lista.cabeza === null : lista.cabeza.dato === datos[0];
    const colaOk = esperado.length === 0 ? lista.cola === null : lista.cola.dato === datos[datos.length - 1];
    const ok =
        JSON.stringify(datos) === JSON.stringify(esperado) &&
        cabezaOk && colaOk && lista.tamanio === datos.length;
    console.log(ok ? `OK ${etiqueta}` : `FALLA ${etiqueta}`, datos);
}
// Condición para buscar (eliminar e insertar)
const porMotivo = (motivo) => (a) => a.motivo === motivo;

function probarAgregacion() {
    // 1. Al final en lista vacía
    let lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    verificar(lista, [vacunacion], "Al final en lista vacía (cabeza===cola)");

    // 2. Al inicio en lista vacía
    lista = new ListaEnlazada();
    lista.agregarAlInicio(vacunacion);
    verificar(lista, [vacunacion], "Al inicio en lista vacía (cabeza===cola)");

    // 3. Al final con un nodo
    lista = new ListaEnlazada();
    lista.agregarAlInicio(control);
    lista.agregarAlFinal(limpieza);
    verificar(lista, [control, limpieza], "Al final con 1 nodo");

    // 4. Al inicio con un nodo
    lista = new ListaEnlazada();
    lista.agregarAlInicio(control);
    lista.agregarAlInicio(vacunacion);
    verificar(lista, [vacunacion, control], "Al inicio con 1 nodo");

    // 5. Al final con varios nodos
    lista.agregarAlFinal(limpieza);
    verificar(lista, [vacunacion, control, limpieza], "Al final con varios");

    // 6. Al inicio con varios nodos
    lista.agregarAlInicio(limpieza);
    verificar(lista, [limpieza, vacunacion, control, limpieza], "Al inicio con varios");

    console.log("Tamaño (tamanio):", lista.obtenerTamanio(), "¿vacía?:", lista.estaVacia());
}

// Eliminar elementos:
function probarEliminacion() {
    // 1. Eliminar en una lista vacía
    let lista = new ListaEnlazada();
    const r1 = lista.eliminar(porMotivo("Vacunación anual"));
    verificar(lista, [], "1. Eliminar en lista vacía → devuelve null y no modifica nada");
    console.assert(r1 === null);

    // 2. Eliminar el único nodo (cabeza y cola a la vez)
    lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    const r2 = lista.eliminar(porMotivo("Vacunación anual"));
    verificar(lista, [], "2. Eliminar el único nodo → cabeza y cola quedan en null");
    console.assert(r2 === vacunacion && lista.cabeza === null && lista.cola === null);

    // 3. Eliminar la cabeza de una lista con varios nodos
    lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    lista.agregarAlFinal(control);
    lista.agregarAlFinal(limpieza);
    const r3 = lista.eliminar(porMotivo("Vacunación anual"));
    verificar(lista, [control, limpieza], "3. Eliminar la cabeza");
    console.assert(r3 === vacunacion);
    console.log(`Cola.siguiente es null? ${lista.cola.siguiente === null}, Tamaño: ${lista.tamanio}`);

    // 4. Eliminar la cola (la operación O(n): hay que hallar al predecesor)
    lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    lista.agregarAlFinal(control);
    lista.agregarAlFinal(limpieza);
    const r4 = lista.eliminar(porMotivo("Limpieza dental"));
    verificar(lista, [vacunacion, control], "4. Eliminar la cola → nueva cola con siguiente=null");
    console.assert(r4 === limpieza && lista.cola.siguiente === null);
    console.log(`Cola.siguiente es null? ${lista.cola.siguiente === null}, Tamaño: ${lista.tamanio}`);

    // 5. Eliminar algo que no existe
    lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    lista.agregarAlFinal(control);
    const r5 = lista.eliminar(porMotivo("Limpieza dental"));
    verificar(lista, [vacunacion, control], "5. Eliminar inexistente → devuelve null, lista intacta");
    console.assert(r5 === null);
    console.log(`Cola.siguiente es null? ${lista.cola.siguiente === null}, Tamaño: ${lista.tamanio}`);

    // 6. Insertar después de la cola (vía condición) → la cola debe actualizarse
    lista = new ListaEnlazada();
    lista.agregarAlFinal(vacunacion);
    lista.agregarAlFinal(control);
    const ok6 = lista.insertarDespuesDe(porMotivo("Control de peso"), limpieza);
    verificar(lista, [vacunacion, control, limpieza], "6. insertarDespuesDe tras la cola → cola actualizada");
    console.assert(ok6 === true && lista.cola.dato === limpieza);
    console.log(`Cola.siguiente es null? ${lista.cola.siguiente === null}, Tamaño: ${lista.tamanio}`);

    // Extra: buscar y con resultado null
    const hallada = lista.buscar(porMotivo("Vacunación anual"));
    console.assert(hallada === vacunacion, "buscar encuentra la primera vacunación");
    const inexistente = lista.buscar(porMotivo("Esterilización"));
    console.assert(inexistente === null, "buscar devuelve null cuando nada cumple");
    console.log("Extra buscar:", hallada !== null && inexistente === null ? "OK" : "FAIL");
}

probarAgregacion();
probarEliminacion();
