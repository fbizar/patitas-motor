const { ListaEnlazada } = require("../src/ListaEnlazada");

const vacunacion = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const control    = { fecha: "15/03", motivo: "Control de peso",  veterinario: "Dr. Gómez", costo: 40000 };
const limpieza   = { fecha: "20/05", motivo: "Limpieza dental",  veterinario: "Dra. Ríos", costo: 150000 };

function verificar(lista, esperado, etiqueta) {
    const datos = lista.aArreglo();
    const ok =
        JSON.stringify(datos) === JSON.stringify(esperado) &&
        lista.cabeza.dato === datos[0] &&
        lista.cola.dato === datos[datos.length - 1] &&
        lista.tamanio === datos.length;
    console.log(ok ? `OK ${etiqueta}` : `FALLA ${etiqueta}`, datos);
}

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