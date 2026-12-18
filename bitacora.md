# Bitácora · Analítica Café Origen

## Día 1 · MiniReto 1 · Exploración de los datos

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


## Día 1 · MiniReto 2 · Los números del día con ciclos

### Plan en pseudocódigo

**valorVenta(venta)**
- Devolver venta.cantidad × venta.precio.

**totalVendido(ventas)** · patrón acumulador
- Iniciar total en 0.
- Recorrer cada venta y sumar valorVenta(venta) al total.
- Devolver total.

**unidadesVendidas(ventas)** · patrón acumulador
- Iniciar unidades en 0.
- Recorrer cada venta y sumar venta.cantidad.
- Devolver unidades.

**ventaMayor(ventas)** · patrón máximo
- Si el arreglo está vacío, devolver null.
- Iniciar mayor con la primera venta.
- Recorrer cada venta: si valorVenta(venta) es mayor que valorVenta(mayor), mayor pasa a ser esa venta.
- Devolver mayor (el registro completo).

**ticketPromedio(ventas)** · acumulador + contador
- Iniciar total en 0 y válidas en 0.
- Recorrer cada venta: si venta.cantidad > 0, sumar su valor al total y sumar 1 a válidas.
- Si válidas es 0, devolver 0 (para no dividir entre 0).
- Devolver total ÷ válidas.

**ventasPorCiudad(ventas, ciudad)** · acumulador con condición
- Normalizar la ciudad buscada: quitar espacios (trim) y pasar a minúscula (toLowerCase).
- Iniciar total en 0.
- Recorrer cada venta: normalizar venta.ciudad; si es igual a la buscada, sumar su valor.
- Devolver total.

### Decisiones con el arreglo vacío

| Función | Devuelve con `[]` | Por qué |
|---|---|---|
| totalVendido | 0 | No hubo ventas: se vendió $0. |
| unidadesVendidas | 0 | No salió ninguna unidad. |
| ventaMayor | null | No hay ningún registro que devolver; inventar uno sería un error. |
| ticketPromedio | 0 | No hay ventas válidas; dividir 0 ÷ 0 daría NaN. |
| ventasPorCiudad | 0 | No hay ventas en ninguna ciudad. |

### Pruebas (node src/probar.js)

| Función | Completo | Un elemento (venta 1) | Vacío |
|---|---|---|---|
| totalVendido | 985000 | 84000 | 0 |
| unidadesVendidas | 21 | 2 | 0 |
| ventaMayor | venta 10 (C07, $168.000) | venta 1 | null |
| ticketPromedio | 89545 | 84000 | 0 |
| ventasPorCiudad("Medellín") | 356000 | 84000 | 0 |

### Traza 1 · totalVendido(ventas)

| Vuelta | Venta | cantidad × precio | total |
|---|---|---|---|
| inicio | — | — | 0 |
| 1 | 1 | 2 × 42000 = 84000 | 84000 |
| 2 | 2 | 1 × 26000 = 26000 | 110000 |
| 3 | 3 | 1 × 95000 = 95000 | 205000 |
| 4 | 4 | 1 × 42000 = 42000 | 247000 |
| 5 | 5 | 3 × 45000 = 135000 | 382000 |
| 6 | 6 | 2 × 26000 = 52000 | 434000 |
| 7 | 7 | 1 × 120000 = 120000 | 554000 |
| 8 | 8 | 0 × 42000 = 0 | 554000 |
| 9 | 9 | 2 × 45000 = 90000 | 644000 |
| 10 | 10 | 4 × 42000 = 168000 | 812000 |
| 11 | 11 | 1 × 95000 = 95000 | 907000 |
| 12 | 12 | 3 × 26000 = 78000 | **985000** |

Resultado del programa: 985000 ✅ coincide.

### Traza 2 · ventasPorCiudad(ventas, "Medellín")

Ciudad buscada normalizada: `"medellín"`.

| Vuelta | Venta | ciudad original | normalizada | ¿Igual? | total |
|---|---|---|---|---|---|
| inicio | — | — | — | — | 0 |
| 1 | 1 | "Medellín" | "medellín" | sí (+84000) | 84000 |
| 2 | 2 | "Bogotá" | "bogotá" | no | 84000 |
| 3 | 3 | "Cali" | "cali" | no | 84000 |
| 4 | 4 | "Medellín" | "medellín" | sí (+42000) | 126000 |
| 5 | 5 | "medellín " | "medellín" | sí (+135000) | 261000 |
| 6 | 6 | "Bogotá" | "bogotá" | no | 261000 |
| 7 | 7 | "Bogotá" | "bogotá" | no | 261000 |
| 8 | 8 | "Cali" | "cali" | no | 261000 |
| 9 | 9 | "Cali" | "cali" | no | 261000 |
| 10 | 10 | "Pereira" | "pereira" | no | 261000 |
| 11 | 11 | "Medellín" | "medellín" | sí (+95000) | 356000 |
| 12 | 12 | "Bogotá " | "bogotá" | no | **356000** |

Resultado del programa: 356000 ✅ coincide. La venta 5 (`"medellín "`) sí se incluyó gracias a la normalización.


## Día 1 · MiniReto 3 · Del ciclo al método

### Las cinco preguntas por función

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | todas las ventas | nada | cada venta → su valor (`map`) | la suma de valores (`reduce`, inicia en 0) | no agrupa |
| unidadesVendidasM | todas las ventas | nada | cada venta → su cantidad (`map`) | la suma de cantidades (`reduce`, inicia en 0) | no agrupa |
| ventasPorCiudadM | todas las ventas | solo las de la ciudad pedida, normalizada (`filter`) | cada venta → su valor (`map`) | la suma de valores (`reduce`, inicia en 0) | no agrupa |
| totalPorCiudad | todas las ventas | nada | la ciudad → nombre normalizado | el valor en la cajita de su ciudad | por ciudad, en un objeto diccionario (`reduce`, inicia en `{}`) |
| unidadesPorProducto | todas las ventas | nada | nada | la cantidad en la cajita de su producto | por producto, en un objeto diccionario |
| topProductosPorValor | todas las ventas | los k primeros (`slice`) | diccionario → lista de pares (`Object.entries`) | el valor por producto | por producto, y luego ordena de mayor a menor (`sort` sobre una copia) |

### Decisiones
- `sort` modifica el arreglo original; por eso ordeno una copia hecha con `[...pares]`.
- `reduce` siempre lleva valor inicial (`0` o `{}`) para que funcione con el arreglo vacío.
- Las ciudades se normalizan con `nombreCiudad`, así "Bogotá" y "Bogotá " quedan en el mismo grupo: 4 ciudades en total.

### Resultado de verificar.js
Todos los pares ciclo/método salen OK. Total por ciudad: Medellín 356000, Bogotá 276000, Cali 185000, Pereira 168000. Top 3: Origen Huila 500 g (294000), Origen Sierra 500 g (225000), Prensa francesa (190000). El orden de `ventas` no cambia.


## Día 1 · MiniReto 4 · Analítica v0.1 y depuración

### Error 1 · "Bogotá aparece dos veces"

| Paso | Detalle |
|---|---|
| Síntoma | En el reporte por ciudad, Bogotá aparece en dos filas. |
| Entrada que lo produce | La venta 12 tiene la ciudad `"Bogotá "` (con espacio al final). Lo mismo pasa con la venta 5: `"medellín "`. |
| Hipótesis | Al agrupar con el texto original, `"Bogotá"` y `"Bogotá "` son textos distintos y crean dos grupos. |
| Prueba realizada | En `verificar.js` agrupé las ciudades sin normalizar: salen 6 (`'Medellín', 'Bogotá', 'Cali', 'medellín ', 'Pereira', 'Bogotá '`). |
| Causa | Los datos traen espacios invisibles y mayúsculas distintas. |
| Corrección | `totalPorCiudad` usa `nombreCiudad` (trim + toLowerCase + primera letra en mayúscula). Resultado: 4 ciudades, verificar.js da OK. |

### Error 2 · "El ticket promedio da NaN en un día sin ventas"

| Paso | Detalle |
|---|---|
| Síntoma | Al filtrar un día sin ventas, el ticket promedio sale NaN. |
| Entrada que lo produce | `ventasDelDia(ventas, "2026-09-07")` devuelve `[]`. |
| Hipótesis | Con 0 ventas, el promedio hace 0 ÷ 0. |
| Prueba realizada | En `verificar.js`: `0 / 0` da NaN, y `ticketPromedio([])` da 0 en mi versión. |
| Causa | La versión del compañero dividía sin revisar si había ventas válidas. |
| Corrección | `ticketPromedio` revisa `if (validas === 0) return 0` antes de dividir (decisión tomada en el MiniReto 2). |

### Verificación final
`node src/reporte.js` muestra las cuatro secciones y el resumen por día, sin NaN, sin undefined y sin ciudades duplicadas. El día sin ventas muestra "no hubo ventas · total $0 · ticket $0".


## Día 2 · MiniReto 5 · ¿Cuánto cuesta cada reporte?

### Predicción (antes de medir)

Si n se multiplica por 10, ¿cuánto se multiplica el número de operaciones?

| Función | Mi predicción | Por qué |
|---|---|---|
| totalVendido | × 10 | Tiene un solo for que pasa una vez por cada venta. |
| ventaMayor | × 10 | Un solo for; aunque compare en cada vuelta, sigue pasando una vez por venta. |
| totalPorCiudad | × 10 | Un solo for que suma cada venta en su ciudad. |
| primeraVenta | no crece | No tiene for, solo toma la primera venta. |


### Resultados (node src/medir.js)

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 200 | 100 | 1 |
| 1.000 | 1.000 | 2.000 | 1.000 | 1 |
| 10.000 | 10.000 | 20.000 | 10.000 | 1 |
| 100.000 | 100.000 | 200.000 | 100.000 | 1 |

### Comparación y clasificación Big O

| Función | ¿Cuánto creció al multiplicar n × 10? | ¿Acerté? | Big O | Justificación |
|---|---|---|---|---|
| totalVendido | × 10 |Sí | O(n) | Un solo `for` que visita cada venta una vez: n operaciones. |
| ventaMayor | × 10 |Sí | O(n) | Un solo `for`; en cada vuelta visita y compara (2 operaciones), total 2n. El 2 no cambia cómo crece: sigue siendo lineal. |
| totalPorCiudad | × 10 | Sí| O(n) | Un solo `for` que visita cada venta y la suma en su grupo: n operaciones. |
| primeraVenta | no crece (siempre 1) |Sí | O(1) | No tiene ciclo: solo toma `ventas[0]`, sin importar cuántas ventas haya. |

Ninguna de estas funciones es O(n²), porque ninguna tiene un ciclo dentro de otro ciclo.


## Día 2 · MiniReto 6 · El reporte que se volvió lento

### Verificación con los datos del Día 1
`clientesRecurrentes(ventas)` devuelve `['C01', 'C02', 'C03']` ✅

### Traza con 5 ventas

Ventas 1 a 5 del Día 1: clientes C01, C02, C03, C01, C04 (posiciones 0 a 4).

| i | cliente i | se compara con j | comparaciones | ¿coincide? |
|---|---|---|---|---|
| 0 | C01 | 1, 2, 3, 4 | 4 | sí, con j = 3 (C01) → se agrega C01 |
| 1 | C02 | 2, 3, 4 | 3 | no |
| 2 | C03 | 3, 4 | 2 | no |
| 3 | C01 | 4 | 1 | no |
| 4 | C04 | (ninguna) | 0 | — |
| | | **Total** | **10** | |

**Generalización:** con n ventas hace (n − 1) + (n − 2) + … + 1 = **n × (n − 1) / 2** comparaciones.
Con 5 ventas: 5 × 4 / 2 = 10 ✅. Con 1.000: 499.500. Con 100.000: unos 5.000 millones.
Como la fórmula tiene n × n, la función es **O(n²)**.

### Tabla de tiempos (node src/tiempos.js)

| n | Tiempo (ms) | ¿Cuántas veces más que el anterior? |
|---|---|---|
| 1.000 | 3,61 | — |
| 2.000 | 12,75 | × 3,5 |
| 4.000 | 59,91 | × 4,7 |
| 8.000 | 255,75 | × 4,3 |
| 16.000 | 876,34 | × 3,4 |

### Análisis
Cada vez que n se duplica, el tiempo se multiplica **aproximadamente por 4**. Eso confirma que es O(n²): si n se multiplica por 2, n² se multiplica por 2² = 4. (No da exactamente 4 porque el computador hace otras cosas al mismo tiempo, y con tiempos pequeños esa diferencia pesa más).

### Estimaciones
Uso la medición más grande (16.000 ventas = 876,34 ms) y la regla del O(n²): el tiempo crece con el **cuadrado** de cuántas veces crece n.

- **100.000 ventas:** 100.000 / 16.000 = 6,25 veces más datos → 6,25² ≈ 39 veces más tiempo → 876,34 ms × 39,06 ≈ 34.232 ms ≈ **34 segundos**.
- **1.000.000 de ventas:** 1.000.000 / 16.000 = 62,5 veces más datos → 62,5² ≈ 3.906 veces más tiempo → 876,34 ms × 3.906 ≈ 3.423.000 ms ≈ **57 minutos**.

Como la estimación para 100.000 es menor a 2 minutos, la ejecuté: tardó **58,8 segundos** (58.787 ms).

Tardó más que lo estimado (34 segundos). La causa es el costo oculto de `includes` (ver abajo): con 100.000 ventas hay hasta 33.333 clientes distintos, la lista `recurrentes` se vuelve muy larga y cada `includes` tiene que revisarla completa. Si estimo desde esta medición real, 1.000.000 de ventas tardaría 58,8 s × 100 ≈ 5.880 s ≈ **98 minutos** (más de hora y media).

### Costo oculto: `includes`
`recurrentes.includes(cliente)` también recorre un arreglo: revisa uno por uno los clientes que ya están en `recurrentes`. Es un **tercer recorrido** escondido dentro de los dos `for`.
- Si se supone lo peor (que `includes` se ejecute en cada comparación y que `recurrentes` sea muy largo), el trabajo sería n × n × n = **O(n³)**.
- En este código el `&&` lo suaviza: `includes` solo se ejecuta cuando los dos clientes coinciden. Aun así, agrega trabajo extra, y cuantos más clientes recurrentes haya, más lento se vuelve.

### Conclusión para la gerente
El reporte de clientes recurrentes compara cada venta con todas las demás, una por una. Con 12 ventas son pocas comparaciones, pero el trabajo no crece al mismo ritmo que las ventas: si las ventas se duplican, el tiempo se multiplica por cuatro. Por eso, con el historial de un año el reporte tarda varios minutos, con 100.000 ventas tarda casi un minuto, y con un millón de ventas tardaría entre una hora y una hora y media. La solución no es un computador más rápido, sino cambiar la forma de buscar los clientes repetidos. Eso es lo que haremos en el Día 3.


## Día 2 · MiniReto 7 · Tiempo, memoria y cadenas de métodos

### Comprobación (node src/comparar.js)
Con 10.000 ventas generadas, `totalCiudadCadena` y `totalCiudadUnaPasada` dan exactamente el mismo valor en las 4 ciudades: todo OK ✅

### Recorridos y arreglos intermedios

| Versión | Recorridos | Arreglos nuevos | Tiempo | Espacio |
|---|---|---|---|---|
| totalCiudadCadena | 4: `map` (n) + `filter` (n) + `map` + `reduce` (sobre las filtradas). En el peor caso, si todas las ventas son de esa ciudad: 4n | 3: el `map` de copias normalizadas (n), el `filter` (hasta n) y el `map` de valores (hasta n) | O(n) | O(n) |
| totalCiudadUnaPasada | 1 | 0 (solo la variable `total`) | O(n) | O(1) |

### ¿Por qué las dos son O(n) en tiempo?
La cadena recorre hasta 4 veces el arreglo: O(4n). Pero Big O mide **cómo crece** el trabajo, no el número exacto, y por eso **se eliminan las constantes**: O(4n) se simplifica a O(n). Si n se multiplica por 10, 4n también se multiplica por 10, igual que n. Las dos crecen de forma lineal; la cadena solo hace más trabajo en cada vuelta.

La diferencia real está en la **memoria**: la cadena crea 3 arreglos que crecen con los datos (O(n)), y la de una pasada solo usa una variable (O(1)).

### Complejidad espacial del motor

| Función | Espacio adicional | Por qué |
|---|---|---|
| valorVenta | O(1) | Solo multiplica dos números. |
| totalVendido | O(1) | Solo la variable `total`. |
| unidadesVendidas | O(1) | Solo la variable `unidades`. |
| ventaMayor | O(1) | Solo guarda la venta mayor en una variable. |
| ticketPromedio | O(1) | Solo `total` y `validas`. |
| ventasPorCiudad | O(1) | Solo `total`. |
| totalVendidoM | O(n) | `map` crea un arreglo de n valores. |
| unidadesVendidasM | O(n) | `map` crea un arreglo de n cantidades. |
| ventasPorCiudadM | O(n) | `filter` y `map` crean arreglos que pueden tener hasta n elementos. |
| nombreCiudad | O(1) | Solo trabaja con un texto corto. |
| totalPorCiudad | O(c) → O(n) en el peor caso | Crea un diccionario con una cajita por ciudad distinta (c). Con 4 ciudades es pequeño, pero si cada venta tuviera una ciudad distinta tendría n cajitas. |
| unidadesPorProducto | O(p) → O(n) en el peor caso | Una cajita por producto distinto (p). |
| topProductosPorValor | O(p) → O(n) en el peor caso | Crea el diccionario de productos, el arreglo de `Object.entries` y la copia `[...pares]` para ordenar: tres estructuras del tamaño de la cantidad de productos. |
| ventasDelDia | O(n) | `filter` devuelve un arreglo nuevo con las ventas del día (hasta n). |
| clientesRecurrentes | O(n) | El arreglo `recurrentes` puede crecer hasta tener un cliente por cada dos ventas. |
| totalCiudadCadena | O(n) | Crea 3 arreglos intermedios. |
| totalCiudadUnaPasada | O(1) | Solo la variable `total`. |

### Decisión: ¿qué versión de totalCiudad queda en el motor?
Escojo la de una pasada ya que solo usa una variable (O(1)) y la cadena crea 3 arreglos intermedios (O(n) de memoria). 
Como el marketplace corre en un servidor con memoria limitada, prefiero ahorrar recursos.
La cadena se lee más fácil, pero la de una pasada también se entiende bien si le pongo comentarios.

## Día 2 · MiniReto 8 · Informe de rendimiento v0.2

Creé `RENDIMIENTO.md` con la clasificación de tiempo y espacio de todas las funciones, la proyección para 1.000.000 de ventas, los riesgos y el plan de optimización de `clientesRecurrentes`.

### Revisión de un compañero

- **Revisó:** Yesica
- **Observación:** Me indicó que la función `clientesRecurrentes` representa el mayor problema de rendimiento, porque tiene dos ciclos anidados y esto hace que el tiempo de ejecución aumente considerablemente cuando crece la cantidad de ventas.
- **Mi respuesta:** Estoy de acuerdo con la observación. Por eso, en el plan de optimización propuse utilizar un diccionario para contar cuántas veces compra cada cliente, recorriendo las ventas una sola vez. 

### Conclusiones del Día 2
- Big O no mide segundos, sino cómo crece el trabajo cuando crecen los datos.
- Las funciones con un solo ciclo son O(n): con 10 veces más datos, hacen 10 veces más trabajo.
- `clientesRecurrentes` es O(n²) por tener un ciclo dentro de otro: al duplicar las ventas, el tiempo se multiplica por 4. Es el mayor riesgo del motor.
- Una cadena de métodos se lee bien, pero crea arreglos intermedios que ocupan memoria; un recorrido único hace lo mismo con memoria O(1).


## Día 3 · MiniReto 9 · Clientes recurrentes en tiempo lineal

### 1. Entender
- **Entrada:** un arreglo de ventas; cada venta tiene un `cliente`.
- **Salida:** un arreglo con los clientes que compraron más de una vez, cada uno una sola vez.
- **Restricción:** con 100.000 ventas debe responder en menos de 1 segundo.

### 2. Ejemplos y casos borde
| Entrada | Salida esperada |
|---|---|
| Las 12 ventas del Día 1 | C01, C02, C03 |
| `[]` (sin ventas) | `[]` |
| Una sola venta | `[]` (nadie repite) |
| Todas las ventas del mismo cliente | solo ese cliente, una vez |
| Ningún cliente repite | `[]` |

### 3. Fuerza bruta y su complejidad
La versión original compara cada venta con todas las siguientes (un `for` dentro de otro): n × (n − 1) / 2 comparaciones → **O(n²)**. Además, `includes` recorre la lista de recurrentes. Con 100.000 ventas tardó 58,8 segundos (MiniReto 6).

### 4. Idea de optimización
El trabajo repetido es buscar una y otra vez al mismo cliente. En vez de comparar cada venta con todas, recorro las ventas **una sola vez** y **guardo** los clientes que ya vi en una estructura donde buscar es instantáneo (O(1)):
- **Set:** "¿ya vi a este cliente?" Si sí, es recurrente.
- **Map:** cuento las compras de cada cliente; los recurrentes son los que tienen más de 1.

### 5. Implementar
En `analitica.js`: `clientesRecurrentesSet`, `comprasPorCliente` y `clientesRecurrentesMap`.

### 6. Probar (node src/optimizado.js)
- Datos del Día 1: las tres versiones devuelven C01, C02 y C03 → OK ✅
- 5.000 ventas generadas: las tres devuelven los mismos clientes (comparando las listas ordenadas) → OK ✅

| n | Original (ms) | Set (ms) | Map (ms) |
|---|---|---|---|
| 1.000 | 2,58 | 0,15 | 0,13 |
| 10.000 | 384,48 | 1,70 | 0,67 |
| 100.000 | no se ejecuta (≈ 58.800, MiniReto 6) | 12,45 | 8,50 |

**Análisis:** de 1.000 a 10.000 ventas (10 veces más datos), la original tardó unas 149 veces más (384,48 ÷ 2,58), porque es cuadrática. Las versiones con Set y Map crecen más o menos 10 veces cada vez que n se multiplica por 10 (por ejemplo, Set: 1,70 → 12,45 ms): crecimiento **lineal, O(n)**. Los tiempos tan pequeños varían un poco en cada ejecución, pero la diferencia con la original es enorme. Con 100.000 ventas las dos tardan muy por debajo de 1 segundo (12,45 ms y 8,50 ms) ✅

### Intercambio entre tiempo y memoria
- **Tiempo:** pasamos de O(n²) a **O(n)**, porque es un solo recorrido y cada `has`, `add`, `get` y `set` tarda O(1).
- **Memoria:** a cambio, usamos más memoria. El Set `vistos` (o el Map `compras`) guarda **un registro por cada cliente distinto**. En el peor caso, si todos los clientes son distintos, guarda n registros: **O(n) de memoria**.
- **¿Vale la pena?** Sí. Gastamos algo de memoria para ahorrar muchísimo tiempo: de casi un minuto a unos milisegundos con 100.000 ventas.


## Día 3 · MiniReto 10 · Combos de regalo y frecuencias

### comboRegalo · fuerza bruta
Prueba todos los pares de productos con dos `for` anidados: n × (n − 1) / 2 pares → **O(n²)**. Con los 8 productos son 28 pares.

### comboRegalo · optimizada con Map (complemento)
Recorre el catálogo **una sola vez**. Para cada producto calcula lo que falta (`valor − precio`) y pregunta si ya vio un producto con ese precio. Buscar en un Map es O(1), así que la función es **O(n)** en tiempo y **O(n)** en memoria (el Map guarda los precios vistos).

**Traza con 87.000:**

| Paso | Producto | Precio | Complemento (87.000 − precio) | ¿Está en vistos? | vistos después |
|---|---|---|---|---|---|
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | no | {26.000} |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | no | {26.000, 42.000} |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | **sí → Origen Huila 500 g** | — |

Resultado: **Origen Huila 500 g + Origen Sierra 500 g** (42.000 + 45.000 = 87.000). Se detiene en el paso 3, sin revisar el resto del catálogo.

**Pruebas:**
| Valor | Resultado |
|---|---|
| 87.000 | Origen Huila 500 g + Origen Sierra 500 g |
| 61.000 | Origen Nariño 250 g + Taza de cerámica |
| 10.000 | null (no hay combinación) |
| catálogo vacío | null |

**Caso borde:** primero se pregunta y después se guarda. Así, con 84.000 el Huila de 42.000 no se empareja consigo mismo: tienen que ser dos productos distintos.

### productoEstrellaPorCiudad
Un Map por ciudad que cuenta cuántas veces aparece cada producto (conteo de frecuencias). Luego, en cada ciudad, se elige el de mayor conteo (patrón máximo).

Resultado con los datos del Día 1: Medellín → Origen Huila 500 g (2 veces) · Bogotá → Origen Nariño 250 g (3 veces) · Cali → Prensa francesa · Pereira → Origen Huila 500 g.

**Regla de desempate:** si dos productos aparecen las mismas veces, gana el que apareció primero en las ventas. En Cali hay empate (Prensa francesa, Origen Huila 500 g y Origen Sierra 500 g aparecen 1 vez cada uno) y gana Prensa francesa porque es la venta 3, la primera de Cali.

**Casos borde:** cuenta apariciones, no unidades (la venta 8 con cantidad 0 sí cuenta como aparición). Las ciudades se normalizan con `nombreCiudad`. Con `[]` devuelve `{}`.

**Complejidad:** un recorrido de las n ventas para contar, más un recorrido de los conteos, que nunca son más que n → **O(n)** en tiempo y O(n) en memoria.

### primerClienteUnico
- **1er recorrido:** cuenta las compras de cada cliente con un Map (`comprasPorCliente`).
- **2do recorrido:** recorre las ventas en orden y devuelve el primer cliente con exactamente 1 compra.

Con los datos del Día 1: C01 (3), C02 (2), C03 (2), **C04 (1)** → devuelve **C04** ✅. Con `[]` devuelve `null`.

**Complejidad:** dos recorridos = 2n → se simplifica a **O(n)**. Memoria O(n) por el Map.

### Resumen de complejidad
| Función | Tiempo | Memoria |
|---|---|---|
| comboRegaloFuerzaBruta | O(n²) | O(1) |
| comboRegalo | O(n) | O(n) |
| productoEstrellaPorCiudad | O(n) | O(n) |
| primerClienteUnico | O(n) | O(n) |


## Día 3 · MiniReto 11 · La mejor racha y el presupuesto exacto

### mejorSemanaBruta · fuerza bruta
Por cada día de inicio vuelve a sumar los k días con otro `for`: (n − k + 1) × k sumas → **O(n × k)**. Con k = 7 hace 7 sumas por cada ventana; si k fuera muy grande (por ejemplo, la mitad de los días), sería casi O(n²).

### mejorSemana · ventana deslizante
Suma una sola vez la primera ventana y luego, por cada día, hace solo 2 operaciones: suma el día que entra y resta el que sale. Recorre los días una vez → **O(n)** en tiempo y **O(1)** en memoria (solo guarda la suma actual y la mejor).

**Las tres primeras posiciones de la ventana (k = 7):**

| Ventana | Días | Sale | Entra | Total |
|---|---|---|---|---|
| 1 | 1 a 7: 320, 410, 280, 390, 510, 620, 700 | — | — | 3.230 (suma inicial) |
| 2 | 2 a 8: 410, 280, 390, 510, 620, 700, 300 | 320 (día 1) | 300 (día 8) | 3.230 − 320 + 300 = **3.210** |
| 3 | 3 a 9: 280, 390, 510, 620, 700, 300, 290 | 410 (día 2) | 290 (día 9) | 3.210 − 410 + 290 = **3.090** |

**Mejor semana de septiembre:** del **día 24 al día 30**, con un total de **3.670** (miles de pesos) = 440 + 500 + 590 + 650 + 720 + 400 + 370.

**Pruebas (node src/semanas.js):**
- Septiembre: las dos versiones dan total 3.670 e inicio el día 24 → OK ✅
- 100.000 días al azar: las dos versiones dan el mismo resultado → OK ✅
- k = 40 (más que los 30 días): devuelve `null`.

| Versión | Tiempo con 100.000 días |
|---|---|
| Fuerza bruta | 1,13 ms |
| Ventana deslizante | 0,58 ms |

La ventana tardó más o menos la mitad, porque hace 2 operaciones por día en vez de 7. Con k = 7 la diferencia es pequeña; con ventanas más grandes (por ejemplo, k = 30) la fuerza bruta se vuelve mucho más lenta, porque tendría que sumar 30 días en cada posición.

### parMasCercano · dos punteros
1. Copia el catálogo y lo ordena de menor a mayor por precio.
2. Un puntero empieza en el más barato (`izq`) y otro en el más caro (`der`).
3. Si la suma **se pasa**, `der` baja a un producto más barato. Si **cabe**, se anota si es la mejor y `izq` sube a uno más caro para intentar acercarse más.
4. Termina cuando los punteros se cruzan.

Catálogo ordenado: Filtros 18 · Nariño 26 · Taza 35 · Huila 500 g 42 · Sierra 45 · Huila 1 kg 79 · Prensa 95 · Molino 120 (en miles).

**Traza con presupuesto 100.000:**

| Paso | izq | der | Suma | ¿Cabe? | Mejor hasta ahora | Movimiento y por qué |
|---|---|---|---|---|---|---|
| 1 | Filtros 18 | Molino 120 | 138 | no | — | `der` baja: se pasó, hay que probar con uno más barato |
| 2 | Filtros 18 | Prensa 95 | 113 | no | — | `der` baja: se pasó |
| 3 | Filtros 18 | Huila 1 kg 79 | 97 | sí | **97** (Filtros + Huila 1 kg) | `izq` sube: cabe, probamos con uno más caro para acercarnos |
| 4 | Nariño 26 | Huila 1 kg 79 | 105 | no | 97 | `der` baja: se pasó |
| 5 | Nariño 26 | Sierra 45 | 71 | sí | 97 (71 no es mejor) | `izq` sube |
| 6 | Taza 35 | Sierra 45 | 80 | sí | 97 | `izq` sube |
| 7 | Huila 500 g 42 | Sierra 45 | 87 | sí | 97 | `izq` sube y se cruza con `der`: termina |

Resultado: **Filtros de papel x100 + Origen Huila 1 kg = 97.000**, lo más cerca de 100.000 sin pasarse.

**Pruebas:**

| Presupuesto | Resultado |
|---|---|
| 100.000 | Filtros de papel x100 + Origen Huila 1 kg = 97.000 |
| 140.000 | Origen Sierra 500 g + Prensa francesa = 140.000 (exacto) |
| 40.000 | `null`: ni los dos más baratos (18 + 26 = 44) caben |

Nunca supera el presupuesto, porque solo se guarda una suma cuando `suma <= presupuesto`.

### Complejidad
| Función | Tiempo | Memoria | Por qué |
|---|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) | Un `for` por cada ventana y otro para sumar sus k días. |
| mejorSemana | O(n) | O(1) | Un solo recorrido; 2 operaciones por día. |
| parMasCercano | **O(n log n)** | O(n) | Ordenar cuesta O(n log n); los dos punteros solo O(n), porque cada paso mueve un puntero y se detienen al cruzarse. Lo que más pesa es ordenar. La memoria es O(n) por la copia ordenada. |

*n log n:* ordenar es un poco más lento que recorrer una vez (O(n)), pero mucho más rápido que comparar todos contra todos (O(n²)).


## Día 3 · MiniReto 12 · Analítica v1.0

### Qué cambió en el reporte
- `src/reporte.js` ahora usa las versiones optimizadas: `clientesRecurrentesSet`, `comboRegalo` y `mejorSemana`.
- Secciones nuevas: clientes recurrentes, producto estrella por ciudad, combo de regalo sugerido, cliente para cupón y mejor semana.
- Función nueva `totalesPorDia`: arma el total de cada día del mes para poder buscar la mejor semana.
- Con `process.argv` el reporte elige los datos: `node src/reporte.js` usa los datos reales y `node src/reporte.js 100000` genera 100.000 ventas.

### Resultados del reporte
- **Datos reales:** recurrentes C01, C02 y C03 · combo Origen Huila 500 g + Origen Sierra 500 g · cupón para C04 · mejor semana del día 1 al 7 con $985.000. Tardó **20,02 ms**.
- **100.000 ventas generadas:** muestra todas las secciones en **72,71 ms**, muy por debajo de los 5 segundos pedidos.

### Comparación v0.1 vs. v1.0 (node src/versiones.js)
| Ventas | v0.1 (ms) | v1.0 (ms) | Veces más rápida |
|---|---|---|---|
| 10.000 | 369,59 | 6,65 | 56 |
| 100.000 | 71.243,17 | 52,63 | 1.354 |

Con 100.000 ventas la v0.1 tardó más de un minuto y la v1.0 cinco centésimas de segundo. La diferencia viene de cambiar `clientesRecurrentes` (O(n²)) por la versión con Set (O(n)).

### Depuración
Al principio, `node src/reporte.js` dio el error *"Identifier 'analitica' has already been declared"*. El código nuevo había quedado pegado debajo del reporte v0.1, así que `analitica` se declaraba dos veces. Se borró el reporte viejo (líneas 1 a 67) y el reporte funcionó.

### Verificación con un clon limpio
Se clonó el repositorio desde GitHub en una carpeta nueva y se ejecutaron `node src/reporte.js` y `node src/reporte.js 100000` para comprobar que funciona sin nada más que Node.js.


## Cierre de la semana

### Lo que construí en cada MiniReto
| MiniReto | Lo que construí |
|---|---|
| 1 · El repositorio y los datos | El repositorio, `datos.js` con las 12 ventas, el diccionario de datos y los casos borde (ciudades mal escritas, cantidad 0, clientes repetidos). |
| 2 · Los números del día con ciclos | Indicadores con `for...of` (total, unidades, venta mayor, ticket promedio, ventas por ciudad), pruebas con arreglo vacío y trazas. |
| 3 · Del ciclo al método | Las mismas cuentas con `map`, `filter` y `reduce`, agrupación por ciudad y producto, top 3 y verificación ciclo contra método. |
| 4 · Analítica v0.1 | Primer reporte por consola y corrección de dos errores: Bogotá repetida y ticket promedio `NaN` sin ventas. |
| 5 · ¿Cuánto cuesta cada reporte? | Generador de ventas al azar y funciones que cuentan sus operaciones, para clasificar cada una en Big O. |
| 6 · El reporte que se volvió lento | Medición real de `clientesRecurrentes`: con 100.000 ventas tardó 58,8 segundos. Se confirmó que es O(n²). |
| 7 · Tiempo, memoria y cadenas | Comparación de una cadena de métodos contra un solo ciclo, y análisis de cuánta memoria usa cada función. |
| 8 · Analítica v0.2 | `RENDIMIENTO.md` con complejidades, mediciones, proyección a 1.000.000 de ventas, riesgos y plan de mejora. |
| 9 · Clientes recurrentes en tiempo lineal | `clientesRecurrentesSet` y `clientesRecurrentesMap`: de O(n²) a O(n); con 10.000 ventas, 384,48 ms → 1,70 ms (unas 226 veces más rápido). |
| 10 · Combos de regalo y frecuencias | `comboRegalo` con búsqueda del complemento, `productoEstrellaPorCiudad` y `primerClienteUnico` con conteo en Map. |
| 11 · La mejor racha y el presupuesto | `mejorSemana` con ventana deslizante y `parMasCercano` con dos punteros. |
| 12 · Analítica v1.0 | Reporte final con todas las secciones, opción de datos generados, comparación v0.1 vs. v1.0 y documentación de entrega. |

### Estrategia que usé en cada optimización
En todas seguí los mismos pasos: **entender** el problema, pensar **ejemplos y casos borde**, hacer primero la **fuerza bruta** y medir su complejidad, buscar **qué trabajo se repite**, **guardar** esa información para no repetirla, y **probar** que las dos versiones dan lo mismo.

| Optimización | Trabajo repetido en la fuerza bruta | Qué guardé o cambié | Resultado |
|---|---|---|---|
| Clientes recurrentes (MR9) | Cada venta se comparaba con todas las demás. | Un Set de clientes ya vistos (o un Map con el conteo). | O(n²) → O(n) |
| Combo de regalo (MR10) | Se probaban todos los pares de productos. | Un Map de precios vistos; por cada producto se busca el que falta. | O(n²) → O(n) |
| Producto estrella y primer cliente único (MR10) | Contar cada producto o cliente recorriendo todo otra vez. | Un Map con el conteo de cada uno, en un solo recorrido. | O(n) |
| Mejor semana (MR11) | Cada bloque de 7 días se sumaba desde cero. | La suma de la ventana anterior: se suma el día que entra y se resta el que sale. | O(n × k) → O(n) |
| Par más cercano (MR11) | Se probarían todos los pares. | Ordenar los precios y mover dos punteros desde los extremos. | O(n²) → O(n log n) |
| Total por ciudad (MR7) | Cuatro recorridos y tres arreglos intermedios. | Un solo ciclo que va sumando. | Mismo O(n), memoria O(n) → O(1) |

### Lo que aprendí
- Una función puede funcionar bien con 12 ventas y ser inservible con 100.000. Hay que medir con datos grandes.
- La mayoría de las optimizaciones cambian **memoria por tiempo**: se guarda algo en un Set o un Map para no volver a recorrer los datos.
- Antes de optimizar hay que tener una versión que funcione y pruebas para comparar.