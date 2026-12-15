const ventas = require("./datos");
const analitica = require("./analitica");

const unaVenta = [ventas[0]];
const vacio = [];

console.log("--- Arreglo completo ---");
console.log("Total vendido:", analitica.totalVendido(ventas));
console.log("Unidades:", analitica.unidadesVendidas(ventas));
console.log("Venta mayor:", analitica.ventaMayor(ventas));
console.log("Ticket promedio:", analitica.ticketPromedio(ventas));
console.log("Medellín:", analitica.ventasPorCiudad(ventas, "Medellín"));

console.log("--- Un solo elemento ---");
console.log("Total vendido:", analitica.totalVendido(unaVenta));
console.log("Unidades:", analitica.unidadesVendidas(unaVenta));
console.log("Venta mayor:", analitica.ventaMayor(unaVenta));
console.log("Ticket promedio:", analitica.ticketPromedio(unaVenta));
console.log("Medellín:", analitica.ventasPorCiudad(unaVenta, "Medellín"));

console.log("--- Arreglo vacío ---");
console.log("Total vendido:", analitica.totalVendido(vacio));
console.log("Unidades:", analitica.unidadesVendidas(vacio));
console.log("Venta mayor:", analitica.ventaMayor(vacio));
console.log("Ticket promedio:", analitica.ticketPromedio(vacio));
console.log("Medellín:", analitica.ventasPorCiudad(vacio, "Medellín"));