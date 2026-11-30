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