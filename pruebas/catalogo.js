const { catalogo, contarServicios, listarCatalogo, profundidad,
        buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("../src/catalogo.js");


function probarServiciosProfundidad() {
    console.log(`Servicios totales: ${contarServicios(catalogo)}`);                    // 9
    console.log(`Profundidad original: ${profundidad(catalogo)} niveles`);             // 3

    listarCatalogo(catalogo);

    // Agrega nueva subcategoría dentro de "Especializada"
    const especializada = catalogo.subcategorias[0].subcategorias[0];
    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [{ nombre: "Examen de vista", precio: 95000 }],
        subcategorias: [],
    });

    console.log(`\nTras agregar Oftalmología:`);
    console.log(`Servicios totales: ${contarServicios(catalogo)}`);                     // 10
    console.log(`Profundidad: ${profundidad(catalogo)} niveles`);                       // 4
    listarCatalogo(especializada, 1);

    console.assert(contarServicios(catalogo) === 10, "el conteo se actualizó solo");
    console.assert(profundidad(catalogo) === 4, "la profundidad se actualizó sola");

    // Elimina Oftamología, que se había agregado para la prueba.
    especializada.subcategorias.pop()
}

function probarBusquedas() {
    // primer nivel, nivel más profundo e inexistente
    console.assert(buscarServicio(catalogo, "Consulta general").precio === 60000, "primer nivel");
    console.assert(buscarServicio(catalogo, "Gata").precio === 280000, "nivel más profundo");
    console.assert(buscarServicio(catalogo, "Peluquería") === null, "inexistente => null");

    console.assert(rutaDeServicio(catalogo, "Gata").join(" > ") === "Patitas > Cirugías > Esterilización > Gata", "ruta completa");
    console.assert(rutaDeServicio(catalogo, "Peluquería") === null, "ruta inexistente => null");

    // Paquete de Cirugías: 780.000 con 10 % = 702.000
    console.assert(precioPaquete(catalogo.subcategorias[1]) === 702000, "paquete Cirugías = 702.000");

    // Rango 80.000–150.000: cinco servicios en el catálogo original
    const enRango = serviciosEnRango(catalogo, 80000, 150000);
    console.log(enRango.map(s => `${s.nombre} ($${s.precio.toLocaleString("es-CO")})`));
    console.assert(enRango.length === 5, "exactamente 5 servicios en el rango");

    // Categoría vacía (caso borde)
    console.assert(precioPaquete({ servicios: [], subcategorias: [] }) === 0, "categoría vacía => 0");
    console.assert(rutaDeServicio({ nombre: "Vacía", servicios: [], subcategorias: [] }, "Gata") === null, "vacía => null");

    console.log("Todas las búsquedas verificadas.");
}

probarServiciosProfundidad();
probarBusquedas();