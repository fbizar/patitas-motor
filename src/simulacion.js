const { Recepcion } = require("./Recepcion");
const { RegistroClinico } = require("../src/RegistroClinico.js");
const { Editor } = require("../src/Editor.js");

const aMinutos = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
};
const aHora = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

const LLEGADAS = new Map();
[
    { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dra. Ríos", costo: 45000 },
    { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 55000 },
    { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 180000 },
    { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 25000 },
    { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 160000 },
    { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 38000 },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 220000 },
].forEach((atencion) => {
    const minuto = aMinutos(atencion.hora);
    LLEGADAS.set(minuto, [...(LLEGADAS.get(minuto) ?? []), { ...atencion, minuto }]);
});

// La recepcionista confunde a una mascota por otra diferente
// Extrae solo la propiedad mascota del map y la transforma en un array con valores únicos.
const CONFUNDIDA_CON = ((mMascota) => {
    const candidatas = [...new Set(
        [...LLEGADAS.values()].flat().map(t => t.mascota)
    )].filter(m => m !== mMascota);
    return candidatas[Math.floor(Math.random() * candidatas.length)];
});

// Reloj: desde la apertura hasta atender a todos
const dia = "16/04";
const DURACION = 20;
const inicio = aMinutos("8:00");
const CIERRE = aMinutos("12:00");
let fin = CIERRE;

const registro = new RegistroClinico();
const editor = new Editor(registro);
const recepcion = new Recepcion();

const atendidos = [];
let consultorioLibreEn = inicio; // la clínica abre con el consultorio libre
let enCurso = null;

for (let minuto = inicio; minuto <= fin; minuto++) {
    // 1. Registrar llegadas de este minuto (convención: llegadas antes que atención)
    if (LLEGADAS.has(minuto)) {
        for (const turno of LLEGADAS.get(minuto)) {
            if (minuto <= CIERRE) {
                recepcion.registrarLlegada(turno);
            } else {
                console.log(`${aHora(minuto)} · ${turno.mascota} no fue admitido: la puerta ya estaba cerrada`)
            }
        }
    }

    // 2. Termina la atención en curso → se registra en el historial vía Editor
    if (enCurso && minuto >= consultorioLibreEn) {
        const atencion = {
            fecha: dia,
            motivo: enCurso.motivo,
            veterinario: enCurso.veterinario,
            costo: enCurso.costo
        };

        //Simulación de error de recepcionista:
        //Elige una mascota diferente a Rocky para agregar al registro.
        if (enCurso.mascota === "Rocky") {
            const mascotaErronea = CONFUNDIDA_CON("Rocky");
            editor.agregar(mascotaErronea, atencion);
            console.log(`\nX ERROR: "${atencion.motivo}" registrada en el historial de ${mascotaErronea}`);

            editor.deshacer();
            console.log(`> Deshecho: salió del historial de ${mascotaErronea}`);

            editor.agregar(enCurso.mascota, atencion);
            console.log(`O Corregido: quedó en el historial de ${enCurso.mascota}\n`);
        } else {

            editor.agregar(enCurso.mascota, atencion);
        }

        enCurso = null;
    }

    // 3. Si el consultorio está libre y hay alguien esperando, llamar al siguiente
    if (minuto >= consultorioLibreEn && recepcion.hayEnEspera()) {
        const turno = recepcion.llamarSiguiente();
        const espera = minuto - turno.minuto;
        enCurso = { ...turno, minutoAtencion: minuto };
        atendidos.push({ ...enCurso, espera });
        console.log(`${aHora(minuto)} · ${turno.mascota} (${turno.tipo}) · espera: ${espera} min`);
        consultorioLibreEn = minuto + DURACION;

        if (consultorioLibreEn > CIERRE)
            fin = consultorioLibreEn;
    }
}


//Verificar que llamarSiguiente vacio no genera errores.
const nadie = recepcion.llamarSiguiente();
if (nadie === null) console.log("\n() Validación: llamarSiguiente con sala vacía devolvió null sin errores");


// Reporte de la mañana
console.log("\n# Orden de atención:");
atendidos.forEach((t, i) =>
    console.log(`${i + 1}. ${t.mascota} — llegó ${t.hora}, atendido ${aHora(t.minutoAtencion)}, esperó ${t.espera} min`)
);

const promedio = (tipo) => {
    const grupo = atendidos.filter(t => t.tipo === tipo);
    return (grupo.reduce((s, t) => s + t.espera, 0) / grupo.length).toFixed(2);
};
console.log(`\n> Espera promedio — Urgencias: ${promedio("Urgencia")} min · Generales: ${promedio("General")} min`);

// Historiales finales
console.log("\nHistoriales clínicos al cierre:");
for (const mascota of registro.mascotas()) {
    console.log(`\n   ${mascota}:`);
    registro.obtenerHistorial(mascota).recorrer((a) =>
        console.log(`     ${a.fecha} · ${a.motivo} · ${a.veterinario} · $${a.costo.toLocaleString("es-CO")}`));
}

// Verificaciones
console.assert(atendidos.length === LLEGADAS.size, "se atendieron las 7 mascotas");
console.assert(atendidos.every(t => t.minutoAtencion >= t.minuto), "nadie atendido antes de llegar");