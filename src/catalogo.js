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

// Busca un servicio por nombre en toda la jerarquía. Detiene la búsqueda
// en cuanto lo encuentra (retorno temprano).
function buscarServicio(categoria, nombre) {
  for (const s of categoria.servicios) {
    if (s.nombre === nombre) return s; // encontrado: no sigo buscando
  }
  for (const sub of categoria.subcategorias) {
    const hallado = buscarServicio(sub, nombre);
    if (hallado !== null) return hallado; // una rama lo encontró: no exploro las demás
  }
  return null;
}

// Devuelve la ruta de servicio especificado en un array.
function rutaDeServicio(categoria, nombre) {
  return rutaAux(categoria, nombre, []);
}

function rutaAux(categoria, nombre, ruta) {
  const rutaActual = [...ruta, categoria.nombre];

  // Caso base: Si el servicio está en este nivel, retorna la ruta actual.
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) return [...rutaActual,nombre];
  }

  // Llama cada una de las subcategorias. Se deja de iterar hasta que se encuentre el servicio buscado
  // o se recorran todas.
  for (const sub of categoria.subcategorias) {
    const rutaServicio = rutaAux(sub, nombre, rutaActual);
    if (rutaServicio !== null) return rutaServicio;
  }

  return null;
}

// Suma de todos los precios de los servicios y aplica un 10% de descuento.
function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

function sumarPrecios(categoria) {
  let total = categoria.servicios.reduce((suma, s) => suma + s.precio, 0);

  for (const sub of categoria.subcategorias) {
    total += sumarPrecios(sub);
  }

  return total;
}

// Todos los servicios con precio entre min y max, en cualquier nivel.
function serviciosEnRango(categoria, min, max) {
    let encontrados = categoria.servicios.filter(s => s.precio >= min && s.precio <= max);
    for (const sub of categoria.subcategorias) {
        encontrados = encontrados.concat(serviciosEnRango(sub, min, max));
    }
    return encontrados;
}



module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
}