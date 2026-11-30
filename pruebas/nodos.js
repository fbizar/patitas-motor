const { Nodo } = require("../src/Nodo");

const n1 = new Nodo({fecha:"02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos",costo: 85000});
const n2 = new Nodo({fecha:"15/03", motivo: "Control de peso", veterinario: "Dr. Gómez",costo: 40000});
const n3 = new Nodo({fecha:"20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos",costo: 150000});

n1.siguiente = n2;
n2.siguiente = n3;

const cabeza = n1;

let nodoActual = cabeza;
let total = 0;
while (nodoActual !== null){
    console.table(nodoActual.dato);
    total += nodoActual.dato.costo;
    nodoActual = nodoActual.siguiente;
}

console.log(`Costo total: $${total.toLocaleString("es-CO")}`);