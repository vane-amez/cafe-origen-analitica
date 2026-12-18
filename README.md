# Analítica Café Origen · v1.0

Motor de análisis de ventas de Café Origen, hecho en JavaScript (Node.js). Con un solo comando muestra un reporte completo de las ventas: totales, ciudades, productos, clientes recurrentes, producto estrella, combo de regalo, cliente para cupón y mejor semana. Funciona con los datos reales o con cientos de miles de ventas generadas, en menos de un segundo.

Proyecto de Algoritmia 2 · Semana 1.

## Requisitos

- [Node.js](https://nodejs.org) instalado (cualquier versión reciente).
- No necesita instalar librerías.

## Cómo ejecutarlo

1. Descarga el proyecto:
   ```bash
   git clone https://github.com/vane-amez/cafe-origen-analitica.git
   cd cafe-origen-analitica
   ```
2. Ejecuta el reporte con los datos reales del Día 1:
   ```bash
   node src/reporte.js
   ```
3. O ejecútalo con la cantidad de ventas que quieras, generadas al azar:
   ```bash
   node src/reporte.js 100000
   ```

### Otros comandos (pruebas y mediciones)

```bash
node src/explorar.js    # revisión de los datos
node src/probar.js      # pruebas con arreglo completo, un elemento y vacío
node src/verificar.js   # compara ciclo vs. método y prueba los errores corregidos
node src/medir.js       # cuenta cuántas operaciones hace cada función con distintos tamaños
node src/tiempos.js     # mide el tiempo real de clientesRecurrentes (la versión lenta)
node src/comparar.js    # compara las dos versiones de totalCiudad
node src/rendimiento.js # mide cada función con 10.000 ventas
node src/optimizado.js  # verifica y mide las versiones optimizadas de clientes recurrentes
node src/combos.js      # combos de regalo, producto estrella y primer cliente único
node src/semanas.js     # mejor semana (ventana deslizante) y par más cercano (dos punteros)
node src/versiones.js   # compara el tiempo de la v0.1 y la v1.0 (tarda cerca de 1 minuto)
```

## Preguntas que responde

- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Cuál fue la venta más grande?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a un día específico, incluso si no hubo ventas?
- ¿Qué clientes compraron más de una vez?
- ¿Qué dos productos suman el valor de una tarjeta regalo?
- ¿Cuál es el producto estrella de cada ciudad y quién es el primer cliente que compró una sola vez?
- ¿Cuál fue la mejor semana de ventas y qué dos productos se acercan más a un presupuesto?

## Estructura del proyecto

- `src/reporte.js`: reporte final v1.0 (datos reales o n ventas generadas)
- `src/analitica.js`: todas las funciones de análisis
- `src/datos.js`: las 12 ventas reales, tal como llegan
- `src/catalogo.js`: los 8 productos del catálogo con su precio
- `src/generador.js`: genera historiales de ventas al azar del tamaño que quieras
- `src/explorar.js`: exploración de los datos
- `src/probar.js`: pruebas de los indicadores
- `src/verificar.js`: verificación ciclo/método y depuración
- `src/instrumentadas.js`: versiones de las funciones que cuentan sus operaciones
- `src/medir.js`: tabla de operaciones para 100, 1.000, 10.000 y 100.000 ventas
- `src/tiempos.js`: mide el tiempo real de clientesRecurrentes con 1.000 a 100.000 ventas
- `src/comparar.js`: comprueba que totalCiudadCadena y totalCiudadUnaPasada dan lo mismo
- `src/rendimiento.js`: mide todas las funciones con 10.000 ventas y calcula la proyección
- `src/optimizado.js`: compara clientesRecurrentes original, con Set y con Map
- `src/combos.js`: pruebas de comboRegalo, productoEstrellaPorCiudad y primerClienteUnico
- `src/semanas.js`: pruebas de mejorSemana y parMasCercano
- `src/versiones.js`: comparación de tiempos entre la v0.1 y la v1.0
- `RENDIMIENTO.md`: informe de rendimiento (complejidades, proyección, riesgos y comparación v0.1 vs. v1.0)
- `bitacora.md`: registro de la semana: datos, planes, mediciones, trazas, depuración y cierre

## Versiones

- **v0.1** (Día 1): primer reporte por consola con los indicadores básicos.
- **v0.2** (Día 2): mediciones de rendimiento e informe `RENDIMIENTO.md`.
- **v1.0** (Día 3): funciones optimizadas (Set, Map, ventana deslizante y dos punteros) y reporte final con todas las secciones.