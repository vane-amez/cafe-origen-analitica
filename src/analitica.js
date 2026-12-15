// Funciones de análisis
// Indicadores del día con ciclos for...of

// Valor de una venta: cantidad × precio. Las demás funciones la usan.
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// Patrón ACUMULADOR: suma el valor de todas las ventas.
function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total = total + valorVenta(venta);
  }
  return total;
}

// Patrón ACUMULADOR: suma las unidades de todas las ventas.
function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades = unidades + venta.cantidad;
  }
  return unidades;
}

// Patrón MÁXIMO: devuelve el registro completo de la venta de mayor valor.
// Con el arreglo vacío no hay registro que devolver: devuelve null.
function ventaMayor(ventas) {
  if (ventas.length === 0) {
    return null;
  }
  let mayor = ventas[0];
  for (const venta of ventas) {
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

// ACUMULADOR + CONTADOR: promedio solo de las ventas válidas (cantidad > 0).
// Si no hay ventas válidas devuelve 0, para no dividir entre 0 (daría NaN).
function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
      validas = validas + 1;
    }
  }
  if (validas === 0) {
    return 0;
  }
  return total / validas;
}

// ACUMULADOR con condición: total vendido en una ciudad.
// trim() quita espacios sobrantes y toLowerCase() pasa a minúscula,
// así "medellín " y "Medellín" cuentan como la misma ciudad.
function ventasPorCiudad(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
};