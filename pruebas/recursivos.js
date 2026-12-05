const { ListaEnlazada } = require("../src/ListaEnlazada.js");

function probarFuncionesRecursivas() {
    const lola = new ListaEnlazada();
    lola.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
    lola.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
    lola.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

    const toby = new ListaEnlazada();
    toby.agregarAlFinal({ fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
    toby.agregarAlFinal({ fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });

    const mia = new ListaEnlazada(); // historial vacío: caso borde

    for (const [nombre, h] of [["Lola", lola], ["Toby", toby], ["Mía", mia]]) {
        console.assert(h.tamanioRecursivo() === h.obtenerTamanio(), `${nombre}: tamaño ✓`);
        console.assert(h.buscarRecursivo(a => a.motivo.includes("Vacun")) === h.buscar(a => a.motivo.includes("Vacun")), `${nombre}: buscar ✓`);
        console.log(`\n${nombre} al revés (recursivo):`);
        h.imprimirAlReves();
    }
    console.assert(lola.costoTotalRecursivo() === 275000, "costo total Lola ✓");
    console.assert(toby.costoTotalRecursivo() === 180000, "costo total Toby ✓");
    console.assert(mia.costoTotalRecursivo() === 0 && mia.tamanioRecursivo() === 0, "Mía vacía ✓");

    console.log("\nVersiones recursivas e iterativas coinciden.");
}

function probarDesbordamiento() {
    const enorme = new ListaEnlazada();
    for (let i = 0; i < 100_000; i++){ //Después de 9.646 genera un stack overflow
        enorme.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, veterinario: "Demo", costo: 1000 });
    }

    console.log(`Total nodos (iterativo): ${enorme.obtenerTamanio()}`);
    try {
        console.log(`Total nodos (recursivo): ${enorme.tamanioRecursivo()}`);
    } catch (e) {
        console.error(`[FAIL] ${e.name}: ${e.message}`); // RangeError: Maximum call stack size exceeded
    }
}

probarFuncionesRecursivas();
probarDesbordamiento();