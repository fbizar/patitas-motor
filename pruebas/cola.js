const { Cola } = require("../src/Cola");

const turnos = [
    { mascota: "Lola", tutor: "Carolina", horaLlegada: "8:00", motivo: "Vacunación anual" },
    { mascota: "Toby", tutor: "Andrés", horaLlegada: "8:05", motivo: "Consulta por cojera" },
    { mascota: "Mía", tutor: "Juliana", horaLlegada: "8:10", motivo: "Esterilización" },
    { mascota: "Max", tutor: "Pedro", horaLlegada: "8:15", motivo: "Revisión de piel" },
    { mascota: "Nala", tutor: "Laura", horaLlegada: "8:20", motivo: "Desparasitación" },
];

function probarCincoTurnos() {
    const cola = new Cola();

    // Desencolar en cola vacía antes de empezar (caso borde)
    console.assert(cola.desencolar() === null, "desencolar en vacía → null");
    console.assert(cola.estaVacia() && cola.frente === null && cola.final === null);
    console.log("Tamaño después de desencolar una cola vacía:", cola.tamanio)

    // Encolar los cinco y verificar FIFO con verFrente
    for (const t of turnos) {
        cola.encolar(t);
        console.assert(cola.verFrente() === turnos[0], "el frente no cambia al encolar");
        console.assert(cola.final.dato === t, "el final es el último encolado");
    }

    // Desencolar todos: deben salir en el orden exacto de llegada
    for (const t of turnos) {
        const salida = cola.desencolar();
        console.assert(salida === t, `salida FIFO: esperaba ${t.mascota}`);
        console.log(`Atendiendo a ${salida.mascota} (llegó ${salida.horaLlegada})`);
    }

    // Estado final válido tras vaciarse
    console.assert(cola.estaVacia() && cola.frente === null && cola.final === null && cola.tamanio === 0,
        "cola vacía con frente, final y tamanio en estado válido");
    console.assert(cola.desencolar() === null, "desencolar en vacía de nuevo → null");

    console.log("Todos los casos de Cola verificados.");
}

function medirColaArreglo(N) {
    const localeN = N.toLocaleString("es-CO");

    //Usando números del 0 a N - 1
    console.log(`\n> Encolando y desencolando ${localeN} números:`);
    const cola = new Cola();
    console.time(`Cola enlazada: ${localeN} encolar + desencolar`);
    for (let i = 0; i < N; i++) cola.encolar(i);
    while (cola.desencolar() !== null) { /* vaciar */ }
    console.timeEnd(`Cola enlazada: ${localeN} encolar + desencolar`);

    const arreglo = [];
    console.time(`Array push + shift: ${localeN}`);
    for (let i = 0; i < N; i++) arreglo.push(i);
    while (arreglo.shift() !== undefined) { /* vaciar */ }
    console.timeEnd(`Array push + shift: ${localeN}`);

    //Usando datos aleatorios
    console.log(`\n> Encolando y desencolando ${localeN} turnos aleatorios:`);
    const cola2 = new Cola();
    const turnos = [];
    for (let i = 0; i < N; i++) {
        turnos.push({ mascota: `Mascota ${i}`, tutor: `Tutor ${i}`, horaLlegada: `${i}`, motivo: "Benchmark" });
    }

    console.time(`Cola enlazada (aleatorios): ${localeN} encolar + desencolar`);
    for (const t of turnos) cola2.encolar(t);
    while (cola2.desencolar() !== null) { }
    console.timeEnd(`Cola enlazada (aleatorios): ${localeN} encolar + desencolar`);

    const arreglo2 = [];
    console.time(`Array push + shift (aleatorios): ${localeN}`);
    for (const t of turnos) arreglo2.push(t);
    while (arreglo2.shift() !== undefined) { /* vaciar */ }
    console.timeEnd(`Array push + shift (aleatorios): ${localeN}`);
}

probarCincoTurnos();
medirColaArreglo(100_000);

