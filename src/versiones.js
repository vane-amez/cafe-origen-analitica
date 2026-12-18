// MiniReto 12 · Compara el tiempo total del análisis v0.1 (funciones originales) y v1.0 (optimizadas).
// Ejecutar con: node src/versiones.js   (tarda alrededor de 1 minuto por la v0.1 con 100.000 ventas)

const catalogo = require("./catalogo");
const generador = require("./generador");
const analitica = require("./analitica");

// v0.1: las funciones como estaban antes de optimizar
function analisisV01(ventas) {
  analitica.totalVendido(ventas);
  analitica.unidadesVendidas(ventas);
  analitica.ticketPromedio(ventas);
  analitica.ventaMayor(ventas);
  analitica.totalPorCiudad(ventas);
  analitica.unidadesPorProducto(ventas);
  analitica.topProductosPorValor(ventas, 3);
  analitica.clientesRecurrentes(ventas); // O(n²)
  analitica.comboRegaloFuerzaBruta(catalogo, 87000); // O(n²)
  analitica.mejorSemanaBruta(analitica.totalesPorDia(ventas), 7); // O(n × k)
}

// v1.0: las funciones optimizadas y las secciones nuevas
function analisisV10(ventas) {
  analitica.totalVendido(ventas);
  analitica.unidadesVendidas(ventas);
  analitica.ticketPromedio(ventas);
  analitica.ventaMayor(ventas);
  analitica.totalPorCiudad(ventas);
  analitica.unidadesPorProducto(ventas);
  analitica.topProductosPorValor(ventas, 3);
  analitica.clientesRecurrentesSet(ventas); // O(n)
  analitica.comboRegalo(catalogo, 87000); // O(n)
  analitica.mejorSemana(analitica.totalesPorDia(ventas), 7); // O(n)
  analitica.productoEstrellaPorCiudad(ventas);
  analitica.primerClienteUnico(ventas);
}

// Devuelve cuántos milisegundos tarda una función con esas ventas
function medir(funcion, ventas) {
  const inicio = performance.now();
  funcion(ventas);
  return performance.now() - inicio;
}

const tamanos = [10000, 100000];
const tabla = [];
for (const n of tamanos) {
  const ventas = generador.generarVentas(n);
  const v01 = medir(analisisV01, ventas);
  const v10 = medir(analisisV10, ventas);
  tabla.push({
    ventas: n,
    "v0.1 (ms)": Number(v01.toFixed(2)),
    "v1.0 (ms)": Number(v10.toFixed(2)),
    "veces más rápida": Math.round(v01 / v10),
  });
}
console.table(tabla);