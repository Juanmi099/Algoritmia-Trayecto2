// src/analitica.js — Funciones de análisis de Café Origen

// ---------- Auxiliares ----------

// Quita espacios sobrantes y pasa a minúscula: "  Bogotá " → "bogotá"
function normalizar(texto) {
  return texto.trim().toLowerCase();
}

// Nombre de ciudad presentable: "  medellín " → "Medellín"
function nombreCiudad(texto) {
  const t = normalizar(texto);
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Valor de una venta: cantidad × precio
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// ---------- MiniReto 2: con ciclos for...of ----------

// Patrón acumulador. Arreglo vacío → 0
function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}

// Patrón acumulador. Arreglo vacío → 0
function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}

// Patrón máximo. Devuelve el registro completo. Arreglo vacío → null
function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

// Acumulador + contador. Solo cuenta ventas con cantidad > 0.
// Sin ventas válidas → 0 (evita 0/0 = NaN)
function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      validas++;
    }
  }
  if (validas === 0) return 0;
  return total / validas;
}

// Acumulador con condición, ignorando mayúsculas y espacios. Arreglo vacío → 0
function ventasPorCiudad(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// ---------- MiniReto 3: con métodos de arreglo ----------

function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((acum, valor) => acum + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((acum, venta) => acum + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  return ventas
    .filter((venta) => normalizar(venta.ciudad) === buscada)
    .map(valorVenta)
    .reduce((acum, valor) => acum + valor, 0);
}

// Diccionario { ciudad: total }. La clave se normaliza para no duplicar grupos
function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, venta) => {
    const clave = nombreCiudad(venta.ciudad);
    grupos[clave] = (grupos[clave] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}

// Diccionario { producto: unidades }
function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + venta.cantidad;
    return grupos;
  }, {});
}

// Los k productos con más valor, de mayor a menor. No modifica `ventas`
function topProductosPorValor(ventas, k) {
  const porProducto = ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});

  const lista = Object.entries(porProducto).map(([producto, valor]) => ({ producto, valor }));

  return [...lista]
    .sort((a, b) => b.valor - a.valor)
    .slice(0, k);
}

// ---------- MiniReto 4 ----------

// Ventas de una fecha (AAAA-MM-DD). Día sin ventas → []
function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

module.exports = {
  valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad,
  totalVendidoM, unidadesVendidasM, ventasPorCiudadM,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor,
  ventasDelDia,
};
