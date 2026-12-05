// src/reporte.js — Reporte v0.1 para la gerencia
const { ventas } = require("./datos");
const a = require("./analitica");

const pesos = (n) => "$ " + Math.round(n).toLocaleString("es-CO");
const linea = (etiqueta, valor) => console.log(`  ${etiqueta.padEnd(24)}${String(valor).padStart(16)}`);
const titulo = (t) => console.log(`\n${"=".repeat(42)}\n ${t}\n${"=".repeat(42)}`);

function resumen(datos) {
  const mayor = a.ventaMayor(datos);
  linea("Total vendido", pesos(a.totalVendido(datos)));
  linea("Unidades vendidas", a.unidadesVendidas(datos));
  linea("Ticket promedio", pesos(a.ticketPromedio(datos)));
  linea("Venta mayor", mayor ? `id ${mayor.id} · ${pesos(a.valorVenta(mayor))}` : "Sin ventas");
}

console.log("\n   CAFÉ ORIGEN · Motor de analítica v0.1");

titulo("1. Resumen general");
resumen(ventas);

titulo("2. Ventas por ciudad");
for (const [ciudad, total] of Object.entries(a.totalPorCiudad(ventas))) {
  linea(ciudad, pesos(total));
}

titulo("3. Unidades por producto");
for (const [producto, unidades] of Object.entries(a.unidadesPorProducto(ventas))) {
  linea(producto, unidades);
}

titulo("4. Top 3 productos por valor");
a.topProductosPorValor(ventas, 3).forEach((p, i) => linea(`${i + 1}. ${p.producto}`, pesos(p.valor)));

for (const fecha of ["2026-09-03", "2026-09-10"]) {
  titulo(`Resumen del día ${fecha}`);
  const delDia = a.ventasDelDia(ventas, fecha);
  if (delDia.length === 0) console.log("  (No hubo ventas este día)");
  resumen(delDia);
}
console.log();
