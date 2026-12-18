// MiniReto 6 · Mide el tiempo real de clientesRecurrentes.

const ventasDia1 = require("./datos");
const { clientesRecurrentes } = require("./analitica");
const { generarVentas } = require("./generador");

// 1. Comprobar que la función es correcta con los 12 datos del Día 1
console.log("Recurrentes con los datos del Día 1:", clientesRecurrentes(ventasDia1));

// 2. Medir el tiempo con tamaños que se duplican
const tamanos = [1000, 2000, 4000, 8000, 16000];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  console.time("n = " + n);
  clientesRecurrentes(ventas);
  console.timeEnd("n = " + n);
}

// 3. Prueba con 100.000 ventas: se ejecuta porque la estimación (unos 34 segundos) es menor a 2 minutos
const grande = generarVentas(100000);
console.time("n = 100000");
clientesRecurrentes(grande);
console.timeEnd("n = 100000");