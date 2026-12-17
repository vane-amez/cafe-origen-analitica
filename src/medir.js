// Mide cuántas operaciones hace cada función con distintos tamaños de datos.

const { generarVentas } = require("./generador");
const instrumentadas = require("./instrumentadas");

const tamanos = [100, 1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);

  // Un contador nuevo, en cero, para cada función
  const c1 = { operaciones: 0 };
  const c2 = { operaciones: 0 };
  const c3 = { operaciones: 0 };
  const c4 = { operaciones: 0 };

  instrumentadas.totalVendidoI(ventas, c1);
  instrumentadas.ventaMayorI(ventas, c2);
  instrumentadas.totalPorCiudadI(ventas, c3);
  instrumentadas.primeraVentaI(ventas, c4);

  filas.push({
    n: n,
    totalVendido: c1.operaciones,
    ventaMayor: c2.operaciones,
    totalPorCiudad: c3.operaciones,
    primeraVenta: c4.operaciones,
  });
}

console.table(filas);