// Demuestra que cada versión con métodos da lo mismo que la versión con ciclo.

const ventas = require("./datos");
const analitica = require("./analitica");

// Compara dos resultados y muestra OK o DIFERENTE
function comparar(nombre, conCiclo, conMetodo) {
  if (conCiclo === conMetodo) {
    console.log("OK", nombre, conCiclo);
  } else {
    console.log("DIFERENTE", nombre, "ciclo:", conCiclo, "método:", conMetodo);
  }
}

// Guardar el orden de los id ANTES de usar las funciones
const ordenAntes = ventas.map((venta) => venta.id).join(",");

console.log("=== Ciclo vs. método ===");
comparar("totalVendido", analitica.totalVendido(ventas), analitica.totalVendidoM(ventas));
comparar("unidadesVendidas", analitica.unidadesVendidas(ventas), analitica.unidadesVendidasM(ventas));
comparar("ventasPorCiudad Medellín", analitica.ventasPorCiudad(ventas, "Medellín"), analitica.ventasPorCiudadM(ventas, "Medellín"));
comparar("ventasPorCiudad Bogotá", analitica.ventasPorCiudad(ventas, "Bogotá"), analitica.ventasPorCiudadM(ventas, "Bogotá"));
comparar("totalVendido vacío", analitica.totalVendido([]), analitica.totalVendidoM([]));
comparar("unidadesVendidas vacío", analitica.unidadesVendidas([]), analitica.unidadesVendidasM([]));
comparar("ventasPorCiudad vacío", analitica.ventasPorCiudad([], "Cali"), analitica.ventasPorCiudadM([], "Cali"));

console.log("=== Total por ciudad ===");
const porCiudad = analitica.totalPorCiudad(ventas);
console.log(porCiudad);
comparar("cantidad de ciudades", 4, Object.keys(porCiudad).length);

console.log("=== Unidades por producto ===");
console.log(analitica.unidadesPorProducto(ventas));

console.log("=== Top 3 productos por valor ===");
console.log(analitica.topProductosPorValor(ventas, 3));

console.log("=== Orden original ===");
const ordenDespues = ventas.map((venta) => venta.id).join(",");
comparar("orden de ventas sin cambios", ordenAntes, ordenDespues);

console.log("=== Depuración: errores reportados por la gerente ===");

// Error 1: Bogotá aparece dos veces.
// Si se agrupa con el texto original (sin normalizar), salen ciudades repetidas:
const sinNormalizar = {};
for (const venta of ventas) {
  sinNormalizar[venta.ciudad] = true;
}
console.log("Ciudades SIN normalizar:", Object.keys(sinNormalizar));
comparar("ciudades CON normalizar (totalPorCiudad)", 4, Object.keys(analitica.totalPorCiudad(ventas)).length);

// Error 2: el ticket promedio da NaN en un día sin ventas.
const diaSinVentas = analitica.ventasDelDia(ventas, "2026-09-07");
console.log("Ventas del 2026-09-07:", diaSinVentas);
console.log("Dividir 0 / 0 da:", 0 / 0);
comparar("ticket de un día sin ventas", 0, analitica.ticketPromedio(diaSinVentas));