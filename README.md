# patitas-motor

Motor v0.1 del sistema de gestión de la clínica veterinaria **Patitas**
(Envigado), desarrollado por Nodo Digital. Gestiona historiales clínicos de
perros y gatos usando estructuras de datos construidas desde cero.

## Estructuras de datos

- `src/Nodo.js` — nodo de la lista: `dato` + `siguiente`
- `src/ListaEnlazada.js` — lista enlazada simple con `cabeza`, `cola` y `tamanio`;
  inserción al inicio/final O(1), búsqueda, inserción intermedia y eliminación
- `src/RegistroClinico.js` — un historial (`ListaEnlazada`) por mascota, indexado en un `Map`

## Cómo ejecutarlo

```bash
node pruebas/nodos.js    # MR1: nodos enlazados a mano (Lola)
node pruebas/lista.js    # MR2-3: seis casos de inserción y eliminación de elementos
node src/reporte.js      # MR4: historiales de Lola, Toby y Mía
```