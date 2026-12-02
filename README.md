# Motor Patitas · v0.2

Motor de la clínica veterinaria Patitas, hecho con estructuras de datos propias en JavaScript.

## Novedades de la v0.2

- **Cola de turnos (FIFO)** con nodos: encolar y desencolar en tiempo constante.
- **Recepción con urgencias:** dos colas; las urgencias pasan primero y dentro de cada tipo se respeta el orden de llegada.
- **Deshacer y rehacer** en los historiales clínicos con dos pilas (LIFO).
- **Simulación de la mañana del sábado** con reporte de atención, tiempos de espera y promedios.
- Validación: llamar al siguiente con la sala vacía muestra un mensaje y no rompe el programa.

## Estructura

```
patitas-motor/
├── src/
│   ├── Nodo.js             (Día 1)
│   ├── ListaEnlazada.js    (Día 1)
│   ├── RegistroClinico.js  (Día 1)
│   ├── Cola.js             MiniReto 5
│   ├── Recepcion.js        MiniReto 6
│   ├── Pila.js             MiniReto 7
│   ├── Editor.js           MiniReto 7
│   └── simulacion.js       MiniRetos 6 y 8
├── pruebas/
│   ├── cola.js             Pruebas de la cola
│   ├── comparacion.js      Cola vs arreglo con 100.000 turnos
│   └── editor.js           Secuencia de deshacer / rehacer
├── bitacora.md
└── README.md
```

## Cómo ejecutar

Necesitas tener Node.js instalado. Desde la carpeta del proyecto:

```bash
node src/simulacion.js        # la mañana completa con su reporte
node pruebas/cola.js          # pruebas de la cola
node pruebas/comparacion.js   # medición con 100.000 turnos
node pruebas/editor.js        # deshacer y rehacer
```
