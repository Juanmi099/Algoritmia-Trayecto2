// MINIRETO 7 - Pila (LIFO: el último en entrar es el primero en salir)
//
// Decisión: la construimos con un ARREGLO.
// ¿Por qué? Porque push() y pop() trabajan siempre en el FINAL del arreglo,
// así que no mueven ningún otro elemento: son O(1).
// (El problema de shift() en la cola era que saca del INICIO y mueve a todos;
//  aquí eso no pasa.) Además el código queda más corto y fácil de leer.

class Pila {
  constructor() {
    this.elementos = [];
  }

  // Pone un dato encima
  apilar(dato) {
    this.elementos.push(dato);
  }

  // Saca y devuelve el de encima (null si está vacía)
  desapilar() {
    if (this.estaVacia()) return null;
    return this.elementos.pop();
  }

  // Mira el de encima sin sacarlo
  verTope() {
    if (this.estaVacia()) return null;
    return this.elementos[this.elementos.length - 1];
  }

  estaVacia() {
    return this.elementos.length === 0;
  }

  tamanio() {
    return this.elementos.length;
  }

  // Vaciar la pila (lo usamos cuando se hace una acción nueva)
  vaciar() {
    this.elementos = [];
  }
}

module.exports = Pila;
