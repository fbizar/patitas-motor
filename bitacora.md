# Bitácora
## Minireto 1 - La consulta cero: el repositorio y el nodo
### Diagrama de nodos (Lola)

cabeza ──► [Vacunación 02/02 | $85.000] ──► [Control 15/03 | $40.000] ──► [Limpieza 20/05 | $150.000] ──► null

```mermaid
graph LR
    cabeza --> N1["<b>Nodo #1</b><br/>Vacunación 02/02 · $85.000"]
    N1 --> N2["<b>Nodo #2</b><br/>Control de peso 15/03 · $40.000"]
    N2 --> N3["<b>Nodo #3</b><br/>Limpieza dental 20/05 · $150.000"]
    N3 --> null["null"]
```

#### ¿Qué pasa si perdemos un enlace?
Si asignamos `n1.siguiente = null`, el recorrido se detiene en el primer nodo:
solo se imprime la vacunación y el total queda en $85.000. Los nodos n2 y n3
siguen existiendo en memoria, pero se vuelven inalcanzables, porque nada los
referencia desde la cabeza. El recolector de basura los eliminaría después.
Es exactamente lo que le pasaba al archivo físico de Patitas: sacar una hoja
rompe la cadena y todo lo posterior "desaparece".

## Minireto 2 - El historial clínico como lista enlazada
### Dibujo de los nodos al agregar al inicio y al final
#### En una lista vacía
**Agregando al final o inicio**
- cabeza = nodoNuevo
- cola = nodoNuevo

```mermaid
graph LR
    subgraph ANTES["Antes · lista vacía"]
        ca["cabeza = null"]
        ck["cola = null"]
    end
    subgraph DF["Después · agregarAlFinal(X)"]
        ca2["cabeza"] --> x1["X"]
        ck2["cola"] --> x1
    end
    subgraph DI["Después · agregarAlInicio(X)"]
        ca3["cabeza"] --> x2["X"]
        ck3["cola"] --> x2
    end
    ANTES ~~~ DF ~~~ DI
```

#### Una lista de 1 nodo
**Agregando al final**
- cola.siguiente = nuevo
- cola = nuevo

**Agregando al incio**
- nuevo.siguiente = cabeza
- cabeza = nuevo
    (La cola no se toca)

```mermaid
graph LR
    subgraph ANTES["Antes · un nodo"]
        ca["cabeza"] --> a1["A"]
        ck["cola"] --> a1
        a1 -.->|"siguiente: null"| n1["∅"]
    end
    subgraph DF["Después · agregarAlFinal(Y)"]
        ca2["cabeza"] --> a2["A"]
        a2 -->|"cambia: cola.siguiente"| y1["Y"]
        ck2["cola"] --> y1
    end
    subgraph DI["Después · agregarAlInicio(Y)"]
        ca3["cabeza"] --> y2["Y"]
        y2 -->|"cambia: nuevo.siguiente"| a3["A"]
        ck3["cola"] --> a3
    end
    ANTES ~~~ DF ~~~ DI
```

#### Un lista con varios nodos
**Agregando al final**
- cola.siguiente = nuevo
- cola = nuevo
    (Igual como el de un solo nodo)

**Agregando al incio**
- nuevo.siguiente = cabeza
- cabeza = nuevo
    (Igual como el de un solo nodo)

```mermaid
graph LR
    subgraph ANTES["Antes · varios nodos"]
        ca["cabeza"] --> a1["A"]
        a1 --> b1["B"]
        b1 --> c1["C"]
        ck["cola"] --> c1
    end
    subgraph DF["Después · agregarAlFinal(D)"]
        ca2["cabeza"] --> a2["A"]
        a2 --> b2["B"]
        b2 --> c2["C"]
        c2 -->|"cola.siguiente"| d1["D"]
        ck2["cola"] --> d1
    end
    subgraph DI["Después · agregarAlInicio(D)"]
        ca3["cabeza"] --> d2["D"]
        d2 -->|"nuevo.siguiente"| a3["A"]
        a3 --> b3["B"]
        b3 --> c3["C"]
        ck3["cola"] --> c3
    end
    ANTES ~~~ DF ~~~ DI
```
### Complejidad de cada método
|Operación|Complejidad|¿Por qué?|
|---|---|---|
|agregarAlInicio|O(1)|Solo reasigna `nuevo.siguiente` y `cabeza`|
|agregarAlFinal|O(1)|Usamos la referencia `cola`; no recorremos nada|
|recorrer|O(n)|Visita los n nodos una vez|
|aArreglo|O(n)|Recorre toda la lista copiando cada dato|
|estaVacia|O(1)|Comparación directa de `cabeza` con `null`|
|obtenerTamanio|O(1)|Devuelve el contador `tamanio`, que se mantiene al día en cada inserción|


## Minireto 3 - Corregir el historial sin romper la cadena
### Dibujos previos: los tres casos de eliminar(condicion)

**Caso A — Eliminar la cabeza.** El `anterior` es null, así que solo se mueve `cabeza` al siguiente nodo. Nunca se toca `cola` (salvo que fuera el único nodo).

```mermaid
flowchart LR
    subgraph ANTES["Antes"]
        ca["cabeza"] --> a1["A"]
        a1 --> b1["B"]
        b1 --> c1["C"]
        ck["cola"] --> c1
    end
    subgraph DESPUES["Después · eliminar(A)"]
        ca2["cabeza"] --> b2["B"]
        b2 --> c2["C"]
        ck2["cola"] --> c2
        a2["A eliminada"]:::eliminado
    end
    classDef eliminado fill:#dd1000,stroke-dasharray: 5 5,opacity:0.5

    ANTES ~~~ DESPUES
```

**Caso B — Eliminar un nodo intermedio.** El nodo anterior "salta" al siguiente del eliminado: anterior.siguiente = actual.siguiente. Ni cabeza ni cola se mueven.

``` mermaid
graph LR
    subgraph ANTES["Antes"]
        ca["cabeza"] --> a1["A"]
        a1 --> b1["B"]
        b1 --> c1["C"]
        ck["cola"] --> c1
    end
    subgraph DESPUES["Después · eliminar(B)"]
        ca2["cabeza"] --> a2["A"]
        a2 -->|"salta sobre B<br> (A.siguiente = C)"| c2["C"]
        ck2["cola"] --> c2
        b2["B eliminada"]:::eliminado
    end
    classDef eliminado fill:#dd1000,stroke-dasharray: 5 5,opacity:0.5

    ANTES ~~~ DESPUES
```

**Caso C — Eliminar la cola.** `cola` se mueve al nodo anterior (anterior). El nuevo `cola.siguiente` debe quedar exactamente null, porque apunta al nodo que se va.

```mermaid
graph LR
    subgraph ANTES["Antes"]
        ca["cabeza"] --> a1["A"]
        a1 --> b1["B"]
        b1 --> c1["C"]
        ck["cola"] --> c1
    end
    subgraph DESPUES["Después · eliminar(C)"]
        ca2["cabeza"] --> a2["A"]
        a2 --> b2["B"]
        ck2["cola"] --> b2
        b2 -.->|"siguiente: null ✓ <br> (cola = B)"| n2["∅"]
        c2["C eliminada"]:::eliminado
    end
    classDef eliminado fill:#dd1000,stroke-dasharray: 5 5,opacity:0.5
    ANTES ~~~ DESPUES
```
### Complejidades de las funciones

| Operación         | Complejidad | ¿Por qué?                                                                                                              |
| ----------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| buscar            | O(n)        | Recorre desde la cabeza hasta hallar el primer nodo que cumpla la condición; en el peor caso (existe o no existe) recorre toda la lista.                                                                                  |
| insertarDespuesDe | O(n)        | Igual que `buscar`, hay que recorrer desde la cabeza hasta hallar el nodo que cumpla la condición; en el peor caso (insertar después de la cola o condición nunca cumplida) se recorre toda la lista. El re-enlace en sí es O(1)                                                                              |
| eliminar          | O(n)        | Hay que hallar el nodo y a su predecesor (la lista solo avanza hacia adelante); eliminar la cola exige llegar hasta el final, recorriendo toda la lista. |


## Minireto 4 - Patitas v0.1: historiales completos
### Tabla comparativa: ListaEnlazada vs. Arreglo

| Operación               | Lista enlazada | Arreglo | Comentario                                                  |
|-------------------------|----------------|---------|-------------------------------------------------------------|
| Agregar al final        | O(1)           | O(1)*   | En la lista, gracias a la referencia `cola`; sin ella sería O(n). En el arreglo, `push` es O(1) amortizado (crece por bloques) |
| Agregar al inicio       | O(1)           | O(n)    | `unshift` desplaza todos los elementos; la lista solo reasigna 2 punteros |
| Acceder a la atención k | O(n)           | O(1)    | El arreglo indexa directo por posición; la lista exige recorrer nodo a nodo |
| Buscar                  | O(n)           | O(n)    | Ambas requieren recorrido lineal (en arreglo no ordenado)   |
| Eliminar la primera     | O(1)           | O(n)    | Quitar la cabeza solo toca `cabeza`; `shift` en arreglo desplaza todo |

**Conclusión**: La lista enlazada es más óptima donde hay inserciones y eliminaciones en los
extremos (históricos que solo crecen al final, colas de espera), y el arreglo
se destaca en acceso aleatorio por posición. Para el historial clínico de Patitas,
donde las atenciones se agregan al final y se recorren en orden, la lista
enlazada encaja bien; para operaciones como "dame la atención número 500",
el arreglo sería superior.

## Minireto 5 - La sala de espera: una cola de turnos
### Estado de una cola
Estado después de encolar a Lola, Toby y Mía, y luego desencolar una vez:
```mermaid
graph LR
    subgraph ENCOLAR["Encolar a Lola, Toby y Mía"]
        fr["frente"] --> t2["Turno<br>Lola · 8:00"]
        t2 --> t3["Turno<br/>Toby · 8:05"]
        t3 --> t4["Turno<br/>Mía · 8:10"]
        fi["final"] --> t4
    end
    subgraph DESENCOLAR["Después de desencolar una vez"]
        fr1["frente"] --> t21["Turno<br/>Toby · 8:05"]
        t21 --> t31["Turno<br/>Mía · 8:10"]
        fi1["final"] --> t31
        lx1["Lola (8:00)"]:::atendido
        lx1 ~~~ fr1

    end
    classDef atendido fill:#dd1000,stroke-dasharray: 5 5,opacity:0.5
    ENCOLAR ~~~ DESENCOLAR
```
> Desencolar saca por el frente (Lola), y si la cola quedara vacía, tanto frente como final deben volver a null — ese es el caso borde análogo al "lista con un solo nodo" del Microreto 2/3.

### Medición: Cola enlazada vs. Array (100.000 turnos)

| Implementación     | Tiempo (Enteros) | Tiempo (Turnos aleatorios) |
| ------------------ | ---------------- | -------------------------- |
| Cola enlazada      | 21.326 ms        | 21.368ms                   |
| Array push + shift | 1.149s           | 1.128s                     |

**Interpretación:** la diferencia confirma empíricamente la complejidad teórica.
`shift()` es O(n): cada desencolado reindexa todos los elementos restantes
(~5.000 millones de movimientos de referencias en total). `desencolar()` de la
cola enlazada es O(1): dos reasignaciones de puntero por operación, sin importar
el tamaño de la fila. El costo no depende del contenido del dato (la variante
con turnos completos rinde igual), sino de la mecánica de la estructura.

### Complejidad de la Cola

| Operación   | Cola enlazada | Array push/shift | ¿Por qué?                                          |
|-------------|---------------|------------------|-----------------------------------------------------|
| encolar     | O(1)          | O(1) amortizado  | Referencia `final` / `push` al final del arreglo    |
| desencolar  | O(1)          | O(n)             | Reasignar `frente` vs. reindexar todo el arreglo    |
| verFrente   | O(1)          | O(1)             | Leer `frente` vs. leer `arreglo[0]`                 |
| estaVacia   | O(1)          | O(1)             | Comparación directa                                 |
| tamanio     | O(1)          | O(1)             | Contador / propiedad `length`                       |

>La asimetría más resaltante está en desencolar: es la única operación donde las
>estructuras se separan, y es justo la que más se usa en una recepción.

## Minireto 6 - Urgencias primero
### Cálculo manual de la mañana del sábado
| Hora (min)  | Evento                                                  | Colas al final del minuto              | Se atiende                                            |
| ----------- | ------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------- |
| 480 (8:00)  | Llega Toby (Gen), consultorio libre                     | Gen: [Toby]                            | **Toby 480–500**                                      |
| 485 (8:05)  | Llega Max (Gen), ocupado                                | Gen: [Max]                             | —                                                     |
| 490 (8:10)  | Llega Luna (Urg), ocupado                               | Gen: [Max] · Urg: [Luna]               | —                                                     |
| 500 (8:20)  | Libre. Llega Simón (Gen) mismo minuto                   | Gen: [Max, Simón] · Urg: [Luna]        | **Luna 500–520** (urgencia salta a Max)               |
| 505 (8:25)  | Llega Kira (Urg), ocupado                               | Gen: [Max, Simón] · Urg: [Kira]        | —                                                     |
| 520 (8:40)  | Libre. Llega Nala (Gen) mismo minuto                    | Gen: [Max, Simón, Nala] · Urg: [Kira]  | **Kira 520–540**                                      |
| 540 (9:00)  | Libre. Llega Rocky (Urg) _exactamente_ cuando se libera | Gen: [Max, Simón, Nala] · Urg: [Rocky] | **Rocky 540–560** (¡empate que decide la convención!) |
| 560 (9:20)  | Libre                                                   | Gen: [Simón, Nala]                     | **Max 560–580**                                       |
| 580 (9:40)  | Libre                                                   | Gen: [Nala]                            | **Simón 580–600**                                     |
| 600 (10:00) | Libre                                                   | —                                      | **Nala 600–620**                                      |

### Orden de atención
| Mascota | Llegada | Atención | Espera |
| ------- | ------- | -------- | ------ |
| Toby    | 8:00    | 8:00     | 0 min  |
| Luna    | 8:10    | 8:20     | 10 min |
| Kira    | 8:25    | 8:40     | 15 min |
| Rocky   | 9:00    | 9:00     | 0 min  |
| Max     | 8:05    | 9:20     | 75 min |
| Simón   | 8:20    | 9:40     | 80 min |
| Nala    | 8:40    | 10:00    | 80 min |

### Nota de diseño: índice de llegadas

Las llegadas se indexan en un Map (minuto → turnos) para que la consulta por
minuto del reloj sea O(1) en vez de filtrar el arreglo en cada tick. Como
varias mascotas podrían llegar en el mismo minuto, la clave guarda un arreglo
de turnos, no un turno único: con clave simple, un segundo `set` sobre el mismo
minuto sobrescribiría la primera llegada sin lanzar error.

### Alcance de la simulación y rechazo de llegadas

La simulación representa la mañana operativa de la clínica: desde la apertura
hasta que el consultorio queda libre y las colas vacías. Una atención cuya
finalización excede el cierre extiende el fin del reloj (deadline reactivo),
así que la política es: la puerta cierra a las 12:00, la sala se drena completa.
Las llegadas después del cierre que caen dentro del tiempo simulado se
reportan como no admitidas; las que ocurren tras el drenaje están fuera del
alcance de la simulación (no hay recepción activa que las observe). Caso
borde verificado: una atención que termina exactamente a las 12:00 con
pacientes esperando — el ciclo alcanza el minuto del cierre y los atiende.

## Minireto 7 - Deshacer y rehacer: la pila
### Pila con nodos o con arreglo.
**Elección**: Nodos

**Justificación:** Aunque ambos son bastante óptimos debido a que tienen la misma complejidad (O(1)), elegí la pila de nodos sobre el arreglo porque con este se aprovecha las estructuras a la medida que previamente se habían desarrollado para el proyecto, así como se hizo con la `Cola`.

### Prueba de la secuencia
Agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C, rehacer.

| Paso | Operación                             | Pila deshacer | Pila rehacer      | Historial |
| ---- | ------------------------------------- | ------------- | ----------------- | --------- |
| 1    | agregar A                             | [+A]          | []                | [A]       |
| 2    | agregar B                             | [+A, +B⟩      | []                | [A, B]    |
| 3    | eliminar A                            | [+A, +B, −A⟩  | []                | [B]       |
| 4    | deshacer (revierte −A: re-agrega A)   | [+A, +B⟩      | [−A⟩]             | [B, A]    |
| 5    | deshacer (revierte +B: elimina B)     | [+A⟩]         | [−A, +B⟩]         | [A]       |
| 6    | rehacer (re-aplica +B)                | [+A, +B⟩]     | [−A⟩]             | [A, B]    |
| 7    | agregar C                             | [+A, +B, +C⟩  | **[] ← se vacía** | [A, B, C] |
| 8    | rehacer (rehacer vacío: no hace nada) | [+A, +B, +C⟩] | []                | [A, B, C] |

## Minireto 8 - Patitas v0.2: la recepción completa
### Tabla de estructuras del motor Patitas (v0.2)

| Estructura       | Principio              | Uso en Patitas                     | Operaciones principales                          |
|------------------|------------------------|------------------------------------|--------------------------------------------------|
| Nodo             | —                      | Pieza mínima de todas las cadenas  | Creación O(1)                                    |
| ListaEnlazada    | Secuencial (enlaces)   | Historial clínico por mascota      | agregarAlFinal O(1) · buscar O(n) · eliminar O(n) |
| RegistroClinico  | Índice (Map)           | Agrupa historiales por mascota     | registrarAtencion O(1) · obtenerHistorial O(1)   |
| Cola             | FIFO                   | Turnos de la sala de espera        | encolar O(1) · desencolar O(1)                   |
| Recepcion        | Prioridad (2 colas)    | Política urgencias-primero         | llamarSiguiente O(1)                             |
| Pila             | LIFO                   | Botones deshacer/rehacer           | apilar O(1) · desapilar O(1)                     |
| Editor           | Dos pilas de acciones  | Corrección de errores de registro  | agregar/eliminar O(1)+delegado · deshacer/rehacer O(1) |

Cada estructura delega en la anterior: la Cola y la Pila reutilizan Nodo, la
Recepcion reutiliza dos Colas, y el Editor reutiliza RegistroClinico y
ListaEnlazada. Ninguna capa implementa mecánica que otra ya resuelve.

### Error de la recepcionista: víctima aleatoria

La mascota con la que se confunde a Rocky se elige al azar entre las demás
mascotas de la mañana (una sola vez por corrida, fuera del reloj), por lo que
cada ejecución cuenta una historia distinta; la salida registra la elección de
esa corrida. El resultado final es determinista: pase lo que pase con el dado,
la corrección con deshacer/registro deja los 7 historiales limpios. Nota: si
la víctima aún no ha sido atendida, el historial erróneo se crea y se vacía
con el deshacer, dejando una entrada de lista vacía en el Map hasta que la
mascota sea atendida de verdad (inofensivo: su atención real se suma a esa
misma lista).

## Minireto 9 - El catálogo de servicios anidado

Perspectiva recursiva: una categoría = sus servicios (locales) + la suma de
sus subcategorías (subproblemas idénticos y más pequeños).

### contarServicios(categoria)
- **Caso base (implícito):** una categoría sin subcategorías no hace más llamadas recursivas desde el `for...of`, así que aporta solo `categoria.servicios.length`.
- **Reducción:** cada subcategoría es un problema idéntico y más pequeño
  (un subárbol del catálogo).
- **Combinación:** `total local (inicial) + total de contarServicios(sub) + ...`.

### listarCatalogo(categoria, nivel)
- **Caso base (implícito):** hoja > imprime sus servicios con la sangría
  de su nivel y no desciende.
- **Reducción:** listar cada subcategoría con `nivel + 1`.
- **Combinación:** la salida se "combina" por orden de impresión: primero
  los servicios propios, luego cada subárbol completo en orden.

### profundidad(categoria)
- **Caso base (implícito):** sin subcategorías > profundidad 1 (solo este nivel).
- **Reducción:** `profundidad(sub)` de cada subcategoría.
- **Combinación:** `1 + max(profundidad de cada sub)` — el máximo sobre las
  ramas, porque la profundidad global es la del camino más largo.

### Traza de contarServicios(Cirugías)

Cirugías tiene 0 servicios propios y 2 subcategorías.

1. Push: contarServicios(Cirugías)        pila: [Cirugías]
     total local = 0; entra al for...of
2. Push: contarServicios(Esterilización)  pila: [Cirugías, Esterilización]
     total local = 2 > sin subcategorías, no itera
3. Pop:  retorna 2 > total = 0 + 2 = 2    pila: [Cirugías]
4. Push: contarServicios(Limpieza dental) pila: [Cirugías, Limpieza dental]
     total local = 1 > sin subcategorías
5. Pop:  retorna 1 > total = 2 + 1 = 3    pila: [Cirugías]
6. Pop:  retorna 3                         pila: []

Profundidad máxima de la pila: 2 frames (Cirugías + una hoja).
En el catálogo completo, la pila máxima es 4 (Patitas > Consultas >
Especializada > [Oftalmología]): la altura de la pila es la profundidad
del árbol, no el número de servicios; es por eso que la memoria de esta
recursión es O(profundidad), aunque visite n servicios.

## Minireto 10 - Buscar en profundidad: rutas y paquetes
### Error del descuento repetido: ¿Por qué no aplicar el descuento en cada llamada recursiva?
```javascript
// Versión errónea
function precioPaquete(categoria) {
    let total = categoria.servicios.reduce((s, x) => s + x.precio, 0);
    for (const sub of categoria.subcategorias) total += precioPaquete(sub);
    return total * 0.9; // aplica el descuento en cada llamada
}
```
Esta manera es incorrecta porque por cada total de los precios calculados en
las diferentes subcategorías, se le está sacando el descuento del 10 % por nivel. A medida que el total va subiendo desde la hoja, cada categoría superior le aplica su propio descuento encima del que ya recibió: un subtotal a 3 niveles de la raíz termina multiplicado por 0,9 × 0,9 × 0,9,
que equivale a un descuento de alrededor del 27 % (0,9³ ≈ 72,9 %), no al 10 %.

Es por ello que los resultados variarían de esta manera con respecto a los de la función correctamente implementada:

| Profundidad                    | Versión correcta            | Versión errónea             |
| ----------------------- | --------------------------- | --------------------------- |
| 3. Esterilización retorna  | 630.000 (suma cruda)        | 630.000 × 0,9 = **567.000** |
| 2. Limpieza dental retorna | 150.000                     | 150.000 × 0,9 = **135.000** |
| 1. Cirugías suma           | 780.000                     | 702.000                     |
| Descuento final         | 780.000 × 0,9 = **702.000** | 702.000 × 0,9 = **631.800** |

## Minireto 11 - El historial, de forma recursiva
### Iterativo vs. recursivo en la ListaEnlazada

| Operación            | Tiempo iter. | Tiempo rec. | Memoria iter. | Memoria rec. |
|----------------------|--------------|-------------|---------------|--------------|
| tamanio              | O(n)         | O(n)        | O(1)          | O(n) ⚠       |
| costoTotal           | O(n)         | O(n)        | O(1)          | O(n) ⚠       |
| buscar               | O(n)         | O(n)        | O(1)          | O(n) ⚠       |
| imprimirAlReves      | O(n)*        | O(n)        | O(n)*         | O(n)         |


> **⚠ Documentado:** Con 100.000 nodos, la recursión lanza
> RangeError: Maximum call stack size exceeded; el iterativo corre sin problema.

* Imprimir al revés iterativamente exige estructura auxiliar (apilar datos en
un arreglo y recorrerlo invertido), así que su costo de memoria O(n) es
elegible y explícito; la versión recursiva lo logra "gratis" con la pila de
llamadas, pero con el mismo costo O(n) — solo que pagado en frames del
runtime, con un techo que puede reventar.

### Decisión: versiones oficiales del motor

- **tamanio, costoTotal, buscar: iterativas.** Mismo tiempo O(n), memoria O(1)
  vs O(n), y sin techo de pila. Un historial clínico crece indefinidamente
  (una mascota con años de visitas), así que el motor no puede permitirse
  que una operación de rutina muera por tamaño. 

- **imprimirAlReves: recursiva.** Es el único caso donde la recursión gana
  algo real: elegancia total (3 líneas) sin estructura auxiliar explícita.
  El riesgo de pila existe igual, pero "ver el historial reciente al revés"
  en la práctica se hace sobre las últimas atenciones, no sobre 100.000
  registros. Si Patitas lo usara sobre historiales enormes, la versión
  iterativa con pila explícita sería la alternativa segura.


> **Conclusión general:** la recursión es la herramienta natural para **jerarquías
  (catálogo)** y para **inversiones**, no para recorridos lineales largos.