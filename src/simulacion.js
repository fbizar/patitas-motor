const { Recepcion } = require("./Recepcion");

const aMinutos = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
};
const aHora = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

const LLEGADAS = new Map();
[
    { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
].forEach((atencion) => {
    const minuto = aMinutos(atencion.hora);
    if (!LLEGADAS.has(minuto)) LLEGADAS.set(minuto, []);
    LLEGADAS.set(minuto, [...LLEGADAS.get(minuto), { ...atencion, minuto }]);
});

const DURACION = 20;
const recepcion = new Recepcion();

const atendidos = [];

// Reloj: desde la apertura hasta atender a todos
const inicio = aMinutos("8:00");
const CIERRE = aMinutos("12:00");
let fin = CIERRE;

let consultorioLibreEn = inicio; // la clínica abre con el consultorio libre

for (let minuto = inicio; minuto <= fin; minuto++) {
    // 1. Registrar llegadas de este minuto (convención: llegadas antes que atención)
    if (LLEGADAS.has(minuto)) {
        for (const turno of LLEGADAS.get(minuto)) {
            if (minuto <= CIERRE){
                recepcion.registrarLlegada(turno);
            } else {
                console.log(`${aHora(minuto)} · ${turno.mascota} no fue admitido: la puerta ya estaba cerrada`)
            }
        }
    }

    // 2. Si el consultorio está libre y hay alguien esperando, llamar al siguiente
    if (minuto >= consultorioLibreEn && recepcion.hayEnEspera()) {
        const turno = recepcion.llamarSiguiente();
        const espera = minuto - turno.minuto;
        atendidos.push({ ...turno, minutoAtencion: minuto, espera });
        console.log(`${aHora(minuto)} · ${turno.mascota} (${turno.tipo}) · espera: ${espera} min`);
        consultorioLibreEn = minuto + DURACION;

        if (consultorioLibreEn > CIERRE)
            fin = consultorioLibreEn;
    }
}

// Reporte final
console.log("\n# Orden de atención:");
atendidos.forEach((t, i) =>
    console.log(`${i + 1}. ${t.mascota} — llegó ${t.hora}, atendido ${aHora(t.minutoAtencion)}, esperó ${t.espera} min`)
);

const promedio = (tipo) => {
    const grupo = atendidos.filter(t => t.tipo === tipo);
    return (grupo.reduce((s, t) => s + t.espera, 0) / grupo.length).toFixed(2);
};
console.log(`\n> Espera promedio — Urgencias: ${promedio("Urgencia")} min · Generales: ${promedio("General")} min`);

console.assert(atendidos.length === LLEGADAS.size, "se atendieron las 7 mascotas");
console.assert(atendidos.every(t => t.minutoAtencion >= t.minuto), "nadie atendido antes de llegar");