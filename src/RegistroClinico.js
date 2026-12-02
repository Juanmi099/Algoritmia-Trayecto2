// DÍA 1 - RegistroClinico
// Guarda el historial de cada mascota. Cada historial es una ListaEnlazada.

const ListaEnlazada = require("./ListaEnlazada.js");

class RegistroClinico {
  constructor() {
    this.historiales = {}; // { "Toby": ListaEnlazada, "Luna": ListaEnlazada, ... }
  }

  // Devuelve el historial de la mascota (si no existe, lo crea)
  obtenerHistorial(mascota) {
    if (!this.historiales[mascota]) {
      this.historiales[mascota] = new ListaEnlazada();
    }
    return this.historiales[mascota];
  }

  // Muestra el historial de cada mascota
  reporte() {
    for (const mascota in this.historiales) {
      const atenciones = this.historiales[mascota].aArreglo();
      console.log(`${mascota}: ${atenciones.length > 0 ? atenciones.join(" | ") : "(sin atenciones)"}`);
    }
  }
}

module.exports = RegistroClinico;
