// Versiones de las funciones que cuentan cuántas operaciones hacen.
// Regla: +1 cada vez que se visita un elemento y +1 cada vez que se compara.

const { valorVenta } = require("./analitica");

// Visita cada venta una vez
function totalVendidoI(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones = contador.operaciones + 1; // visita
    total = total + valorVenta(venta);
  }
  return total;
}

// Visita cada venta y además la compara con la mayor
function ventaMayorI(ventas, contador) {
  if (ventas.length === 0) {
    return null;
  }
  let mayor = ventas[0];
  for (const venta of ventas) {
    contador.operaciones = contador.operaciones + 1; // visita
    contador.operaciones = contador.operaciones + 1; // comparación
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

// Visita cada venta y la suma en la cajita de su ciudad
function totalPorCiudadI(ventas, contador) {
  const grupos = {};
  for (const venta of ventas) {
    contador.operaciones = contador.operaciones + 1; // visita
    const ciudad = venta.ciudad.trim();
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
  }
  return grupos;
}

// Complejidad constante: solo toma la primera venta, sin recorrer nada
function primeraVentaI(ventas, contador) {
  contador.operaciones = contador.operaciones + 1; // un solo acceso
  return ventas[0];
}

module.exports = { totalVendidoI, ventaMayorI, totalPorCiudadI, primeraVentaI };