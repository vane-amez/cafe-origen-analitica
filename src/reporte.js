// Reporte de ventas de Café Origen v0.1
// Ejecutar con: node src/reporte.js

const ventas = require("./datos");
const analitica = require("./analitica");

// Da formato de pesos colombianos: 985000 → "$985.000"
function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

// Muestra el resumen de una fecha. Si no hubo ventas, lo dice claramente.
function resumenDelDia(fecha) {
  const delDia = analitica.ventasDelDia(ventas, fecha);
  if (delDia.length === 0) {
    console.log(`  ${fecha}: no hubo ventas · total ${pesos(0)} · ticket ${pesos(0)}`);
  } else {
    console.log(`  ${fecha}: ${delDia.length} ventas · total ${pesos(analitica.totalVendido(delDia))} · ticket ${pesos(analitica.ticketPromedio(delDia))}`);
  }
}

const mayor = analitica.ventaMayor(ventas);

console.log("==============================================");
console.log("     CAFÉ ORIGEN · REPORTE DE VENTAS v0.1");
console.log("==============================================");

// 1. Resumen general
console.log("\nRESUMEN GENERAL");
console.log("  Total vendido:     " + pesos(analitica.totalVendido(ventas)));
console.log("  Unidades vendidas: " + analitica.unidadesVendidas(ventas));
console.log("  Ticket promedio:   " + pesos(analitica.ticketPromedio(ventas)));
console.log(`  Venta mayor:       ${pesos(analitica.valorVenta(mayor))} (venta ${mayor.id}, ${mayor.cliente}, ${mayor.producto}, ${mayor.ciudad})`);

// 2. Ventas por ciudad
console.log("\nVENTAS POR CIUDAD");
const porCiudad = analitica.totalPorCiudad(ventas);
for (const par of Object.entries(porCiudad)) {
  const ciudad = par[0];
  const total = par[1];
  console.log("  " + ciudad.padEnd(12) + pesos(total));
}

// 3. Unidades por producto
console.log("\nUNIDADES POR PRODUCTO");
const porProducto = analitica.unidadesPorProducto(ventas);
for (const par of Object.entries(porProducto)) {
  const producto = par[0];
  const unidades = par[1];
  console.log("  " + producto.padEnd(22) + unidades);
}

// 4. Top 3 productos por valor
console.log("\nTOP 3 PRODUCTOS POR VALOR");
const top = analitica.topProductosPorValor(ventas, 3);
let puesto = 1;
for (const par of top) {
  console.log("  " + puesto + ". " + par[0].padEnd(22) + pesos(par[1]));
  puesto = puesto + 1;
}

// 5. Resumen de un día con ventas y de un día sin ventas
console.log("\nRESUMEN POR DÍA");
resumenDelDia("2026-09-03");
resumenDelDia("2026-09-07");
console.log("==============================================");