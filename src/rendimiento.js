// MiniReto 8 · Mide cada función del motor con 10.000 ventas y proyecta su tiempo para 1.000.000 de ventas.

const { generarVentas } = require("./generador");
const analitica = require("./analitica");

const ventas = generarVentas(10000);
const filas = [];

// ¿Cuántas veces más trabajo hay con 1.000.000 que con 10.000? (100 veces más datos)
// O(1): no cambia · O(n): 100 veces · O(n²): 100 × 100 = 10.000 veces
const multiplicador = { "O(1)": 1, "O(n)": 100, "O(n²)": 10000 };

function medir(nombre, complejidad, tarea) {
  const inicio = performance.now();
  tarea();
  const fin = performance.now();
  const ms = fin - inicio;
  const proyeccion = ms * multiplicador[complejidad];
  filas.push({
    funcion: nombre,
    tiempo: complejidad,
    ms_10mil: Number(ms.toFixed(3)),
    segundos_1millon: Number((proyeccion / 1000).toFixed(2)),
  });
}

medir("valorVenta", "O(1)", () => analitica.valorVenta(ventas[0]));
medir("totalVendido", "O(n)", () => analitica.totalVendido(ventas));
medir("unidadesVendidas", "O(n)", () => analitica.unidadesVendidas(ventas));
medir("ventaMayor", "O(n)", () => analitica.ventaMayor(ventas));
medir("ticketPromedio", "O(n)", () => analitica.ticketPromedio(ventas));
medir("ventasPorCiudad", "O(n)", () => analitica.ventasPorCiudad(ventas, "Medellín"));
medir("totalVendidoM", "O(n)", () => analitica.totalVendidoM(ventas));
medir("unidadesVendidasM", "O(n)", () => analitica.unidadesVendidasM(ventas));
medir("ventasPorCiudadM", "O(n)", () => analitica.ventasPorCiudadM(ventas, "Medellín"));
medir("totalPorCiudad", "O(n)", () => analitica.totalPorCiudad(ventas));
medir("unidadesPorProducto", "O(n)", () => analitica.unidadesPorProducto(ventas));
medir("topProductosPorValor", "O(n)", () => analitica.topProductosPorValor(ventas, 3));
medir("ventasDelDia", "O(n)", () => analitica.ventasDelDia(ventas, "2026-09-03"));
medir("clientesRecurrentes", "O(n²)", () => analitica.clientesRecurrentes(ventas));
medir("totalCiudadCadena", "O(n)", () => analitica.totalCiudadCadena(ventas, "Medellín"));
medir("totalCiudadUnaPasada", "O(n)", () => analitica.totalCiudadUnaPasada(ventas, "Medellín"));

console.table(filas);