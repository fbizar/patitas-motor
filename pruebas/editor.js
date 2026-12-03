const { Editor } = require("../src/Editor.js");
const { RegistroClinico } = require("../src/RegistroClinico.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/06", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "05/06", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "10/06", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 30000 };

const estado = (paso) => {
    const d = registro.obtenerHistorial("Lola")?.aArreglo() ?? [];
    console.log(`${paso}`);
    console.log(`   historial: [${d.map(a => a.motivo).join(", ")}]`);
    console.log(`   deshacer(${editor.deshacerPila.tamanio}) rehacer(${editor.rehacerPila.tamanio})`);
};

estado("0. Inicio");

editor.agregar("Lola", A); estado("1. Agregar A");
editor.agregar("Lola", B); estado("2. Agregar B");
editor.eliminar("Lola", a => a === A); estado("3. Eliminar A");

editor.deshacer(); estado("4. Deshacer (re-agrega A)");
editor.deshacer(); estado("5. Deshacer (elimina B)");
editor.rehacer();  estado("6. Rehacer (re-agrega B)");
editor.agregar("Lola", C); estado("7. Agregar C (rehacer se vacía)");
const r8 = editor.rehacer(); estado("8. Rehacer (no hace nada)");
console.assert(r8 === false, "el rehacer del paso 8 no debe tener efecto");

// Casos borde: pilas vacías no fallan
console.assert(editor.rehacer() === false, "rehacer con pila vacía → false");
while (editor.deshacer()) {} // vaciar todo el deshacer
console.assert(editor.deshacer() === false, "deshacer con pila vacía → false");
console.assert(registro.obtenerHistorial("Lola").estaVacia(), "historial quedó vacío tras deshacer todo");

console.log("\nTodos los casos del Editor verificados.");