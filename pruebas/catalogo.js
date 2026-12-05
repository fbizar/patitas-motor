const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/catalogo.js");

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