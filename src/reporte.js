// Reporte de ventas de Café Origen v1.0
// Con los datos reales del Día 1:    node src/reporte.js
// Con n ventas generadas al azar:    node src/reporte.js 100000

const datosReales = require("./datos");
const catalogo = require("./catalogo");
const generador = require("./generador");
const analitica = require("./analitica");

// 1. ¿Datos reales o generados? Se lee el número que se escribe después del comando.
const n = Number(process.argv[2]);
let ventas;
let origen;
if (n > 0) {
  ventas = generador.generarVentas(n);
  origen = n.toLocaleString("es-CO") + " ventas generadas al azar";
} else {
  ventas = datosReales;
  origen = "datos reales del Día 1 (12 ventas)";
}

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

console.time("Tiempo total del reporte");

console.log("==============================================");
console.log("     CAFÉ ORIGEN · REPORTE DE VENTAS v1.0");
console.log("==============================================");
console.log("Datos: " + origen);

// 2. Resumen general
const mayor = analitica.ventaMayor(ventas);
console.log("\nRESUMEN GENERAL");
console.log("  Total vendido:     " + pesos(analitica.totalVendido(ventas)));
console.log("  Unidades vendidas: " + analitica.unidadesVendidas(ventas).toLocaleString("es-CO"));
console.log("  Ticket promedio:   " + pesos(analitica.ticketPromedio(ventas)));
console.log(`  Venta mayor:       ${pesos(analitica.valorVenta(mayor))} (venta ${mayor.id}, ${mayor.cliente}, ${mayor.producto}, ${mayor.ciudad})`);

// 3. Ventas por ciudad
console.log("\nVENTAS POR CIUDAD");
for (const par of Object.entries(analitica.totalPorCiudad(ventas))) {
  console.log("  " + par[0].padEnd(12) + pesos(par[1]));
}

// 4. Unidades por producto
console.log("\nUNIDADES POR PRODUCTO");
for (const par of Object.entries(analitica.unidadesPorProducto(ventas))) {
  console.log("  " + par[0].padEnd(22) + par[1].toLocaleString("es-CO"));
}

// 5. Top 3 productos por valor
console.log("\nTOP 3 PRODUCTOS POR VALOR");
const top = analitica.topProductosPorValor(ventas, 3);
let puesto = 1;
for (const par of top) {
  console.log("  " + puesto + ". " + par[0].padEnd(22) + pesos(par[1]));
  puesto = puesto + 1;
}

// 6. Resumen de un día con ventas y de un día sin ventas
console.log("\nRESUMEN POR DÍA");
resumenDelDia("2026-09-03");
resumenDelDia("2026-09-07");

// 7. Clientes recurrentes (versión optimizada con Set, O(n))
console.log("\nCLIENTES RECURRENTES");
const recurrentes = analitica.clientesRecurrentesSet(ventas);
let lista = recurrentes.slice(0, 10).join(", ");
if (recurrentes.length > 10) {
  lista = lista + ", ...";
}
console.log("  " + recurrentes.length.toLocaleString("es-CO") + " clientes compraron más de una vez: " + lista);

// 8. Producto estrella por ciudad
console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
for (const par of Object.entries(analitica.productoEstrellaPorCiudad(ventas))) {
  console.log("  " + par[0].padEnd(12) + par[1]);
}

// 9. Combo de regalo sugerido (versión optimizada con Map, O(n))
console.log("\nCOMBO DE REGALO SUGERIDO (tarjeta de $87.000)");
const combo = analitica.comboRegalo(catalogo, 87000);
if (combo === null) {
  console.log("  No hay dos productos que sumen ese valor");
} else {
  console.log("  " + combo[0] + " + " + combo[1]);
}

// 10. Cliente para cupón
console.log("\nCLIENTE PARA CUPÓN (primer cliente que compró una sola vez)");
const cliente = analitica.primerClienteUnico(ventas);
if (cliente === null) {
  console.log("  Todos los clientes compraron más de una vez");
} else {
  console.log("  " + cliente);
}

// 11. Mejor semana (ventana deslizante, O(n))
console.log("\nMEJOR SEMANA DEL MES");
const semana = analitica.mejorSemana(analitica.totalesPorDia(ventas), 7);
console.log(`  Del día ${semana.diaInicio} al día ${semana.diaInicio + 6} · ${pesos(semana.total)}`);

console.log("==============================================");
console.timeEnd("Tiempo total del reporte");