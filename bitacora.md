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