# Informe de rendimiento · Analítica Café Origen v0.2

Documento técnico para el marketplace: describe cuánto tiempo y cuánta memoria usa cada función del motor, con mediciones reales.

- **n** = cantidad de ventas.
- **Tiempo:** cómo crece el número de operaciones cuando crece n.
- **Espacio:** memoria adicional que usa la función, sin contar los datos que recibe.
- **Mediciones:** `node src/rendimiento.js` con 10.000 ventas generadas al azar (`src/generador.js`).

## Clasificación de las funciones

| Función | Qué hace | Tiempo | Espacio | Justificación (según el código) | Medido con 10.000 ventas (ms) |
|---|---|---|---|---|---|
| valorVenta | cantidad × precio de una venta | O(1) | O(1) | Una sola multiplicación, sin ciclos. | 0,013 |
| totalVendido | suma el valor de todas las ventas | O(n) | O(1) | Un `for...of` que visita cada venta una vez; solo usa `total`. | 1,014 |
| unidadesVendidas | suma las unidades | O(n) | O(1) | Un `for...of`; solo usa `unidades`. | 0,314 |
| ventaMayor | devuelve la venta de mayor valor | O(n) | O(1) | Un `for...of` con una comparación por vuelta (2n operaciones, se simplifica a n); solo guarda la venta mayor en una variable. | 0,586 |
| ticketPromedio | promedio de las ventas con cantidad > 0 | O(n) | O(1) | Un `for...of`; solo usa `total` y `validas`. | 1,187 |
| ventasPorCiudad | total de una ciudad, con ciclo | O(n) | O(1) | Un `for...of` con un `if`; solo usa `total`. | 0,707 |
| totalVendidoM | total vendido con métodos | O(n) | O(n) | `map` recorre y crea un arreglo de n valores; `reduce` lo recorre otra vez (2n → n). | 0,295 |
| unidadesVendidasM | unidades con métodos | O(n) | O(n) | `map` crea un arreglo de n cantidades; `reduce` lo suma. | 0,253 |
| ventasPorCiudadM | total de una ciudad con métodos | O(n) | O(n) | `filter` + `map` + `reduce`: hasta 3 recorridos (3n → n) y 2 arreglos intermedios. | 0,594 |
| totalPorCiudad | agrupa el total por ciudad | O(n) | O(c) | Un `reduce`; crea un diccionario con una cajita por ciudad distinta (c = 4 hoy; en el peor caso, n). | 1,356 |
| unidadesPorProducto | agrupa unidades por producto | O(n) | O(p) | Un `reduce`; una cajita por producto distinto (p = 5 hoy; en el peor caso, n). | 0,359 |
| topProductosPorValor | los k productos que más dinero generan | O(n) | O(p) | Un `reduce` para agrupar (n) y un `sort` sobre los p productos. Como p es pequeño (5), lo que más trabajo da es recorrer las n ventas. Crea el diccionario, el arreglo de `Object.entries` y su copia para ordenar. | 0,429 |
| ventasDelDia | ventas de una fecha | O(n) | O(n) | `filter` recorre todas las ventas y devuelve un arreglo nuevo (hasta n). | 0,188 |
| clientesRecurrentes | clientes que compraron más de una vez | **O(n²)** | O(n) | Un `for` dentro de otro: n × (n − 1) / 2 comparaciones. Además, `includes` recorre `recurrentes`, que puede crecer hasta n / 2. | **354,15** |
| totalCiudadCadena | total de una ciudad con map → filter → map → reduce | O(n) | O(n) | Hasta 4 recorridos (4n → n) y 3 arreglos intermedios. | 0,855 |
| totalCiudadUnaPasada | total de una ciudad en un solo ciclo | O(n) | O(1) | Un `for...of` y ningún arreglo nuevo; solo usa `total`. | 1,043 |

**Nota sobre las mediciones:** los tiempos menores a 2 ms cambian un poco en cada ejecución, porque el computador hace otras tareas al mismo tiempo y las primeras veces que se ejecuta una función, JavaScript va un poco más lento. Por eso, en esta medición `totalCiudadCadena` salió un poco más rápida que `totalCiudadUnaPasada`, aunque hace más trabajo. Con tiempos tan pequeños esa diferencia no es confiable. Lo que sí es claro es que todas las funciones O(n) tardan alrededor de 1 ms y `clientesRecurrentes` tarda unas 350 veces más.

## Proyección para 1.000.000 de ventas

Cálculo a partir de la medición con 10.000 ventas. 1.000.000 es 100 veces más datos:
- **O(n):** tiempo medido × 100.
- **O(n²):** tiempo medido × 100² = × 10.000.

| Reporte | Tiempo | Medido con 10.000 (ms) | Proyección con 1.000.000 |
|---|---|---|---|
| totalVendido | O(n) | 1,014 | 0,10 segundos |
| ventaMayor | O(n) | 0,586 | 0,06 segundos |
| ticketPromedio | O(n) | 1,187 | 0,12 segundos |
| totalPorCiudad | O(n) | 1,356 | 0,14 segundos |
| unidadesPorProducto | O(n) | 0,359 | 0,04 segundos |
| topProductosPorValor | O(n) | 0,429 | 0,04 segundos |
| totalCiudadCadena | O(n) | 0,855 | 0,09 segundos |
| totalCiudadUnaPasada | O(n) | 1,043 | 0,10 segundos |
| **clientesRecurrentes** | **O(n²)** | **354,15** | **3.541,5 segundos (≈ 59 minutos)** |

Comparación con el MiniReto 6: allí, `clientesRecurrentes` tardó 58,8 segundos con 100.000 ventas medidas de verdad; × 100 da unos 98 minutos para 1.000.000. Las dos proyecciones coinciden en lo importante: **cerca de una hora o más**, mientras que todos los demás reportes tardan menos de un segundo.

## Riesgos

**Criterio:** primero, cómo crece el **tiempo** (O(n²) es peor que O(n)); después, cuánta **memoria** extra usa (O(n) es peor que O(1)), porque el servidor del marketplace tiene memoria limitada.

1. **clientesRecurrentes · riesgo alto.** O(n²) en tiempo: si las ventas se duplican, el tiempo se multiplica por 4. Con 1.000.000 de ventas tardaría cerca de una hora.
2. **totalCiudadCadena, totalVendidoM, unidadesVendidasM, ventasPorCiudadM, ventasDelDia · riesgo medio.** Tiempo lineal, pero crean arreglos del tamaño de los datos (O(n) de memoria). Con 1.000.000 de ventas ocupan mucha memoria en un servidor limitado.
3. **topProductosPorValor, totalPorCiudad, unidadesPorProducto · riesgo bajo.** Tiempo lineal; su memoria depende de cuántos productos o ciudades distintos haya, que hoy son pocos.
4. **totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, totalCiudadUnaPasada · riesgo muy bajo.** Tiempo lineal y memoria constante.
5. **valorVenta · sin riesgo.** O(1) en tiempo y en espacio.

## Plan de optimización: clientesRecurrentes

- **¿Qué trabajo se repite?** Por cada venta, la función vuelve a recorrer todas las ventas siguientes buscando el mismo cliente. Un cliente que aparece muchas veces se compara una y otra vez. Además, `includes` vuelve a recorrer la lista `recurrentes` cada vez que hay una coincidencia.
- **¿Qué información se podría guardar?** Cuántas veces ha comprado cada cliente, en un **diccionario de conteo**: `{ C01: 3, C02: 2, C03: 2, C04: 1, ... }`.
- **Idea de mejora:**
  1. Recorrer las ventas **una sola vez**, sumando 1 en la cajita de cada cliente.
  2. Al final, quedarse con los clientes cuya cuenta sea mayor que 1.
- **Resultado esperado:** pasa de O(n²) a **O(n)** en tiempo, a cambio de O(c) de memoria para el diccionario (c = clientes distintos). Con 1.000.000 de ventas pasaría de cerca de una hora a menos de un segundo.