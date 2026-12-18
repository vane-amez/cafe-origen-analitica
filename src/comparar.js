// MiniReto 7 · Comprueba que las dos versiones de totalCiudad dan lo mismo.

const { generarVentas } = require("./generador");
const analitica = require("./analitica");

const ventas = generarVentas(10000);
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

for (const ciudad of ciudades) {
  const cadena = analitica.totalCiudadCadena(ventas, ciudad);
  const unaPasada = analitica.totalCiudadUnaPasada(ventas, ciudad);
  if (cadena === unaPasada) {
    console.log("OK", ciudad, cadena);
  } else {
    console.log("DIFERENTE", ciudad, "cadena:", cadena, "una pasada:", unaPasada);
  }
}