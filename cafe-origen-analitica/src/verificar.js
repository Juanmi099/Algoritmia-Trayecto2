// src/verificar.js — Compara versión con ciclo vs. versión con métodos
const { ventas } = require("./datos");
const a = require("./analitica");

function comparar(nombre, conCiclo, conMetodo) {
  const estado = conCiclo === conMetodo ? "OK" : "DIFERENTE";
  console.log(`${estado.padEnd(10)} ${nombre}: ciclo=${conCiclo} | método=${conMetodo}`);
}

const casos = { completo: ventas, unElemento: [ventas[0]], vacio: [] };

for (const nombre in casos) {
  const d = casos[nombre];
  console.log(`\n=== ${nombre} ===`);
  comparar("totalVendido", a.totalVendido(d), a.totalVendidoM(d));
  comparar("unidadesVendidas", a.unidadesVendidas(d), a.unidadesVendidasM(d));
  for (const ciudad of ["Medellín", "Bogotá ", "cali", "Pereira"]) {
    comparar(`ventasPorCiudad(${ciudad})`, a.ventasPorCiudad(d, ciudad), a.ventasPorCiudadM(d, ciudad));
  }
}

const ciudades = Object.keys(a.totalPorCiudad(ventas));
console.log("\nCiudades agrupadas:", ciudades, ciudades.length === 4 ? "OK" : "DIFERENTE");

a.topProductosPorValor(ventas, 3);
console.log("ventas sigue empezando por id 1:", ventas[0].id === 1 ? "OK" : "DIFERENTE");
