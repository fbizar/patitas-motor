const { RegistroClinico } = require("./RegistroClinico.js")

const registro = new RegistroClinico();

// Datos digitalizados de Patitas (tabla del enunciado)
registro.registrarAtencion("Lola (gata)", { fecha: "02/02", motivo: "Vacunación anual",   veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola (gata)", { fecha: "15/03", motivo: "Control de peso",    veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola (gata)", { fecha: "20/05", motivo: "Limpieza dental",    veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby (perro)", { fecha: "10/01", motivo: "Consulta por cojera",  veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby (perro)", { fecha: "12/01", motivo: "Radiografía de pata",  veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby (perro)", { fecha: "05/04", motivo: "Vacunación anual",     veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía (gata)", { fecha: "18/02", motivo: "Esterilización",          veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía (gata)", { fecha: "25/02", motivo: "Control posquirúrgico",   veterinario: "Dra. Ríos", costo: 0 });

const esVacunacion = (a) => a.motivo === "Vacunación anual";

for (const mascota of registro.mascotas()) {
    const historial = registro.obtenerHistorial(mascota);

    let numero = 0;
    let costoTotal = 0;
    historial.recorrer((a) => {
        numero++;
        costoTotal += a.costo;
    });

    const ultimaVacunacion = historial.buscar(esVacunacion);

    console.log(`\n> ${mascota} — ${numero} atención(es) — Total: $${costoTotal.toLocaleString("es-CO")}`);
    historial.recorrer((a) =>
        console.log(`   ${a.fecha}: ${a.motivo}  ${a.veterinario} - $${a.costo.toLocaleString("es-CO")}`)
    );
    console.log(`   Última vacunación: ${ultimaVacunacion ? `${ultimaVacunacion.fecha} (${ultimaVacunacion.veterinario})` : "sin registro"}`);
}