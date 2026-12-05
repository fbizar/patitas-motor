const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

// Cuenta todos los servicios de la categoría y todas sus subcategorías.
function contarServicios(categoria) {
    let total = categoria.servicios.length; // aporte local
    for (const sub of categoria.subcategorias) {  
        total += contarServicios(sub); // reducción: cada subárbol
    }
    return total;
}

// Imprime el catálogo con sangría según el nivel
function listarCatalogo(categoria, nivel = 0) {
    const sangria = "  ".repeat(nivel); 
    console.log(`${sangria}${categoria.nombre}`);

    for (const s of categoria.servicios) {
        console.log(`${sangria} > ${s.nombre} — $${s.precio.toLocaleString("es-CO")}`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1); // reducción: descender un nivel
    }
}

// Devuelve cuántos niveles tiene el catálogo desde esta categoría (inclusive)
function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) return 1; // hoja: solo yo
    let maximo = 0;
    for (const sub of categoria.subcategorias) {
        maximo = Math.max(maximo, profundidad(sub)); // combinación: máximo
    }
    return 1 + maximo;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
}