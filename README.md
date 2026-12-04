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

## v0.2 — Recepción

- `src/Cola.js` — cola FIFO basada en nodos (encolar/desencolar O(1))
- `src/Recepcion.js` — dos colas con prioridad: urgencias antes que generales
- `src/Pila.js` — pila LIFO basada en nodos (apilar/desapilar O(1))
- `src/Editor.js` — deshacer/rehacer sobre el registro clínico con dos pilas
- `src/simulacion.js` — simulación de la mañana: prioridad, registro de historiales
  con corrección de errores (deshacer) y validación de sala vacía

```bash
node src/simulacion.js    # mañana completa con reporte e historiales
node pruebas/cola.js      # casos FIFO y benchmark cola vs. array (100.000 turnos)
node pruebas/editor.js    # traza de deshacer/rehacer
```