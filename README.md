# Analítica Café Origen · v0.2

Motor de análisis de ventas de Café Origen, hecho en JavaScript (Node.js). Lee el historial de ventas y muestra un reporte por consola, sin necesidad de abrir el código. Algoritmia 2 · Semana 1.

## Cómo ejecutarlo

Necesitas Node.js instalado. Desde la carpeta del proyecto:

```bash
node src/reporte.js     # reporte completo para la gerencia
node src/explorar.js    # revisión de los datos
node src/probar.js      # pruebas con arreglo completo, un elemento y vacío
node src/verificar.js   # compara ciclo vs. método y prueba los errores corregidos
node src/medir.js       # mide cuántas operaciones hace cada función con distintos tamaños de datos
node src/tiempos.js     # mide el tiempo real de clientesRecurrentes
node src/comparar.js    # compara las dos versiones de totalCiudad
node src/rendimiento.js # mide cada función con 10.000 ventas
node src/combos.js      # combos de regalo, producto estrella y primer cliente único
node src/optimizado.js  # verifica y mide las versiones optimizadas de clientes recurrentes
node src/semanas.js     # mejor semana (ventana deslizante) y par más cercano (dos punteros)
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

## Estructura

- `src/datos.js`: las 12 ventas, tal como llegan
- `src/analitica.js`: funciones de análisis (ciclos, métodos, agrupaciones, ranking y ventas por día)
- `src/reporte.js`: reporte de ventas v0.1
- `src/explorar.js`: exploración de los datos
- `src/probar.js`: pruebas de los indicadores
- `src/verificar.js`: verificación ciclo/método y depuración
- `src/generador.js`: genera historiales de ventas al azar del tamaño que quieras
- `src/instrumentadas.js`: versiones de las funciones que cuentan sus operaciones
- `src/medir.js`: tabla de operaciones para 100, 1.000, 10.000 y 100.000 ventas
- `src/tiempos.js`: mide el tiempo real de clientesRecurrentes con 1.000 a 100.000 ventas
- `src/comparar.js`: comprueba que totalCiudadCadena y totalCiudadUnaPasada dan lo mismo con 10.000 ventas
- `src/rendimiento.js`: mide todas las funciones con 10.000 ventas y calcula la proyección
- `src/catalogo.js`: los 8 productos del catálogo con su precio
- `src/combos.js`: pruebas de comboRegalo, productoEstrellaPorCiudad y primerClienteUnico
- `src/optimizado.js`: compara clientesRecurrentes original, con Set y con Map
- `src/semanas.js`: pruebas de mejorSemana y parMasCercano
- `RENDIMIENTO.md`: informe de rendimiento (tiempo, memoria, proyección, riesgos y plan de mejora)
- `bitacora.md`: diccionario de datos, casos borde, pseudocódigo, trazas y registro de depuración