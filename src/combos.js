// MiniReto 10 · Pruebas de combos de regalo y frecuencias.
// Ejecutar con: node src/combos.js

const catalogo = require("./catalogo");
const ventas = require("./datos");
const analitica = require("./analitica");

console.log("=== Combo de regalo ===");
const valores = [87000, 61000, 10000];
for (const valor of valores) {
  console.log(valor, "fuerza bruta:", analitica.comboRegaloFuerzaBruta(catalogo, valor));
  console.log(valor, "optimizada:  ", analitica.comboRegalo(catalogo, valor));
}
console.log("catálogo vacío:", analitica.comboRegalo([], 87000));

console.log("=== Producto estrella por ciudad ===");
console.log(analitica.productoEstrellaPorCiudad(ventas));
console.log("sin ventas:", analitica.productoEstrellaPorCiudad([]));

console.log("=== Primer cliente único ===");
console.log(analitica.primerClienteUnico(ventas));
console.log("sin ventas:", analitica.primerClienteUnico([]));