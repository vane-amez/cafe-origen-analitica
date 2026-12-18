// MiniReto 11 · Pruebas de mejor semana (ventana deslizante) y par más cercano (dos punteros).
// Ejecutar con: node src/semanas.js

const catalogo = require("./catalogo");
const analitica = require("./analitica");

// Totales diarios de septiembre, en miles de pesos
const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

// Compara dos resultados de semana: mismo total y mismo día de inicio
function mismaSemana(a, b) {
  return a.total === b.total && a.diaInicio === b.diaInicio;
}

console.log("=== Mejor semana de septiembre ===");
const bruta = analitica.mejorSemanaBruta(ventasDiarias, 7);
const ventana = analitica.mejorSemana(ventasDiarias, 7);
console.log("Fuerza bruta:", bruta);
console.log("Ventana deslizante:", ventana);
console.log(mismaSemana(bruta, ventana) ? "OK septiembre" : "DIFERENTE septiembre");
console.log("k mayor que los días:", analitica.mejorSemana(ventasDiarias, 40));

console.log("=== 100.000 días al azar ===");
const muchosDias = [];
for (let i = 0; i < 100000; i++) {
  muchosDias.push(Math.floor(Math.random() * 601) + 200); // entre 200 y 800
}
console.time("fuerza bruta");
const brutaGrande = analitica.mejorSemanaBruta(muchosDias, 7);
console.timeEnd("fuerza bruta");
console.time("ventana deslizante");
const ventanaGrande = analitica.mejorSemana(muchosDias, 7);
console.timeEnd("ventana deslizante");
console.log(mismaSemana(brutaGrande, ventanaGrande) ? "OK 100.000 días" : "DIFERENTE 100.000 días");

console.log("=== Par más cercano al presupuesto ===");
const presupuestos = [100000, 140000, 40000];
for (const presupuesto of presupuestos) {
  console.log(presupuesto, analitica.parMasCercano(catalogo, presupuesto));
}