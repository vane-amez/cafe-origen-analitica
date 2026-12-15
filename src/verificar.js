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