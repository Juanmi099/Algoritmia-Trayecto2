// DÍA 1 - ListaEnlazada
// Una fila de nodos conectados: cabeza -> nodo -> nodo -> null

const Nodo = require("./Nodo.js");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.tamanio = 0;
  }

  // Agrega un dato al final de la lista
  agregar(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevo;
    } else {
      let actual = this.cabeza;
      while (actual.siguiente !== null) {
        actual = actual.siguiente;
      }
      actual.siguiente = nuevo;
    }

    this.tamanio++;
  }

  // Inserta un dato en una posición (0 = al inicio)
  insertarEn(posicion, dato) {
    const nuevo = new Nodo(dato);

    if (posicion === 0) {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    } else {
      let anterior = this.cabeza;
      for (let i = 0; i < posicion - 1; i++) {
        anterior = anterior.siguiente;
      }
      nuevo.siguiente = anterior.siguiente;
      anterior.siguiente = nuevo;
    }

    this.tamanio++;
  }

  // Elimina el nodo de una posición y devuelve su dato
  eliminarEn(posicion) {
    if (posicion < 0 || posicion >= this.tamanio) return null;

    let eliminado;

    if (posicion === 0) {
      eliminado = this.cabeza;
      this.cabeza = this.cabeza.siguiente;
    } else {
      let anterior = this.cabeza;
      for (let i = 0; i < posicion - 1; i++) {
        anterior = anterior.siguiente;
      }
      eliminado = anterior.siguiente;
      anterior.siguiente = eliminado.siguiente;
    }

    this.tamanio--;
    return eliminado.dato;
  }

  // Busca la posición del primer dato que cumpla la condición (-1 si no hay)
  buscarPosicion(condicion) {
    let actual = this.cabeza;
    let posicion = 0;

    while (actual !== null) {
      if (condicion(actual.dato)) return posicion;
      actual = actual.siguiente;
      posicion++;
    }

    return -1;
  }

  // Devuelve los datos en un arreglo (útil para imprimir)
  aArreglo() {
    const datos = [];
    let actual = this.cabeza;

    while (actual !== null) {
      datos.push(actual.dato);
      actual = actual.siguiente;
    }

    return datos;
  }
}

module.exports = ListaEnlazada;
