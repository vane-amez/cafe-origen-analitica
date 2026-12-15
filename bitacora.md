# Bitácora · Analítica Café Origen

## MiniReto 1 · Exploración de los datos

### Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | número | Identificador único de la venta. |
| `fecha` | texto (AAAA-MM-DD) | Día en que se hizo la venta. |
| `cliente` | texto | Código del cliente (C01, C02…). |
| `producto` | texto | Nombre del producto vendido. |
| `ciudad` | texto | Ciudad de la venta. |
| `cantidad` | número | Unidades vendidas. |
| `precio` | número | Precio de una unidad, en pesos colombianos. |

### Casos borde detectados

| # | Problema | Dónde | Decisión |
|---|---|---|---|
| 1 | Venta con cantidad 0 | venta 8 (C06, Cali) | Suma 0 al total, pero no cuenta como venta real para el ticket promedio. |
| 2 | Ciudad escrita en minúscula y con espacio al final | venta 5: `"medellín "` | Normalizar (quitar espacios con `trim` y pasar a minúscula) antes de comparar o agrupar. |
| 3 | Ciudad con espacio al final | venta 12: `"Bogotá "` | Normalizar igual que el caso 2, para que no aparezca como una ciudad distinta. |
| 4 | Clientes repetidos | C01 (3 veces), C02 y C03 (2 veces) | Es válido: un cliente puede comprar varias veces. No se eliminan. |