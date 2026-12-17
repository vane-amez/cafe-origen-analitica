// Genera historiales de ventas al azar.

const productos = [
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 },
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

// Devuelve un número entero al azar entre minimo y maximo (los dos incluidos)
function numeroAlAzar(minimo, maximo) {
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

// Devuelve un arreglo con n ventas
function generarVentas(n) {
  const ventas = [];
  const totalClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 1; i <= n; i++) {
    const producto = productos[numeroAlAzar(0, productos.length - 1)];
    const dia = numeroAlAzar(1, 30);

    ventas.push({
      id: i,
      fecha: "2026-09-" + String(dia).padStart(2, "0"),
      cliente: "C" + numeroAlAzar(1, totalClientes),
      producto: producto.nombre,
      ciudad: ciudades[numeroAlAzar(0, ciudades.length - 1)],
      cantidad: numeroAlAzar(1, 5),
      precio: producto.precio,
    });
  }

  return ventas;
}

module.exports = { generarVentas };