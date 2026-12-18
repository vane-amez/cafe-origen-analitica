// MiniReto 9 · Verifica y mide las tres versiones de clientes recurrentes.
// Ejecutar con: node src/optimizado.js

const ventasDia1 = require("./datos");
const analitica = require("./analitica");
const { generarVentas } = require("./generador");

// Ordena la lista y la une en un texto, para comparar sin importar el orden
function ordenado(lista) {
  return [...lista].sort().join(",");
}

function verificar(nombre, ventas) {
  const original = ordenado(analitica.clientesRecurrentes(ventas));
  const conSet = ordenado(analitica.clientesRecurrentesSet(ventas));
  const conMap = ordenado(analitica.clientesRecurrentesMap(ventas));
  if (original === conSet && conSet === conMap) {
    console.log("OK", nombre);
  } else {
    console.log("DIFERENTE", nombre);
  }
}

// 1. Verificación
console.log("=== Verificación ===");
console.log("Día 1 con Set:", analitica.clientesRecurrentesSet(ventasDia1));
console.log("Día 1 con Map:", analitica.clientesRecurrentesMap(ventasDia1));
verificar("datos del Día 1", ventasDia1);
verificar("5.000 ventas generadas", generarVentas(5000));

// 2. Medición
console.log("=== Tiempos ===");
const tamanos = [1000, 10000, 100000];

for (const n of tamanos) {
  const ventas = generarVentas(n);

  // La original solo hasta 10.000: con 100.000 tarda casi un minuto (MiniReto 6)
  if (n <= 10000) {
    console.time("original n = " + n);
    analitica.clientesRecurrentes(ventas);
    console.timeEnd("original n = " + n);
  }

  console.time("Set n = " + n);
  analitica.clientesRecurrentesSet(ventas);
  console.timeEnd("Set n = " + n);

  console.time("Map n = " + n);
  analitica.clientesRecurrentesMap(ventas);
  console.timeEnd("Map n = " + n);
}